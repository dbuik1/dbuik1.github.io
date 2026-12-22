// Runs the real editor in Chrome or Edge, with saving slowed or broken, and
// checks what ends up in drafts/. The editor fetches from and pushes to GitHub
// by itself, so it runs on a copy of the site that git can't be used in.
import test, { before, beforeEach, after, afterEach } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { cp, mkdir, mkdtemp, readdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { setTimeout as wait } from "node:timers/promises";
import { chromium } from "playwright-core";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEFT_OUT = new Set(["node_modules", "_site", "drafts", ".git"]);
const POST = "2020-01-02-made-up-post.md";
const AUTOSAVE = 1200;

let copy, editor, browser, page, address, saves;

async function launch() {
  const executablePath = process.env.TEST_BROWSER;
  const choices = executablePath ? [{ executablePath }] : [{ channel: "chrome" }, { channel: "msedge" }];
  const errors = [];
  for (const options of choices) {
    try {
      return await chromium.launch(options);
    } catch (e) {
      errors.push(e.message);
    }
  }
  throw new Error(`These tests need Chrome or Edge, or a path in TEST_BROWSER.\n${errors.join("\n")}`);
}

async function copySite() {
  const dir = await mkdtemp(path.join(os.tmpdir(), "editor-drafts-"));
  for (const name of await readdir(ROOT)) {
    if (!LEFT_OUT.has(name) && !name.startsWith(".")) await cp(path.join(ROOT, name), path.join(dir, name), { recursive: true });
  }
  // Linked one by one, so Vite's cache is written in the copy.
  const modules = path.join(ROOT, "node_modules");
  await mkdir(path.join(dir, "node_modules"));
  for (const entry of await readdir(modules, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.isFile()) continue;
    await symlink(path.join(modules, entry.name), path.join(dir, "node_modules", entry.name), "junction");
  }
  await writeFile(path.join(dir, "src/blog", POST), "---\ntitle: Made-up post\nlevel: unexplored\nimportance: low\n---\n\nThe published text.\n");
  return dir;
}

const freePort = () =>
  new Promise((resolve) => {
    const probe = createServer().listen(0, "127.0.0.1", () => {
      const { port } = probe.address();
      probe.close(() => resolve(port));
    });
  });

async function until(what, check, ms = 15000) {
  for (const end = Date.now() + ms; Date.now() < end; await wait(25)) if (await check()) return;
  assert.fail(`Waited too long for ${what}.`);
}

before(async () => {
  copy = await copySite();
  const port = await freePort();
  address = `http://127.0.0.1:${port}/`;
  let output = "";
  editor = spawn(process.execPath, ["editor/server.js"], { cwd: copy, env: { ...process.env, PORT: String(port), GIT_DIR: path.join(copy, "no-git") } });
  for (const stream of [editor.stdout, editor.stderr]) stream.on("data", (d) => (output += d));
  await until("the editor to start", () => {
    if (editor.exitCode !== null) throw new Error(`The editor stopped:\n${output}`);
    return output.includes("Writing editor");
  }, 60000);
  browser = await launch();
  // The first visit makes Vite prepare its packages, which can reload the page.
  const first = await browser.newPage();
  await first.goto(address, { waitUntil: "networkidle", timeout: 60000 });
  await first.close();
});

after(async () => {
  await browser?.close();
  if (editor?.exitCode === null) {
    const stopped = new Promise((resolve) => editor.once("exit", resolve));
    editor.kill();
    await stopped;
  }
  if (copy) await rm(copy, { recursive: true, force: true, maxRetries: 5 });
});

// Every save goes through here. "hold" keeps it on its way until release().
beforeEach(async () => {
  await rm(path.join(copy, "drafts"), { recursive: true, force: true });
  saves = { mode: "pass", started: 0, active: 0, held: [] };
  page = await browser.newPage();
  page.on("dialog", (d) => d.accept());
  await page.route("**/api/draft", async (route) => {
    if (route.request().method() !== "POST") return route.continue();
    saves.started++;
    saves.active++;
    try {
      if (saves.mode === "hold") await new Promise((go) => saves.held.push(go));
      if (saves.mode === "refuse") await route.fulfill({ status: 500, contentType: "application/json", body: '{"error":"The disk is full."}' });
      else if (saves.mode === "drop") await route.abort();
      else await route.fulfill({ response: await route.fetch() });
    } finally {
      saves.active--;
    }
  });
  await page.goto(address, { waitUntil: "networkidle" });
});

afterEach(() => page.close({ runBeforeUnload: false }));

function release() {
  saves.mode = "pass";
  for (const go of saves.held.splice(0)) go();
}

const saveStarts = (n) => until(`save ${n} to start`, () => saves.started >= n);

// Long enough for an automatic save still to come to have started.
async function settled() {
  await wait(AUTOSAVE + 300);
  await until("saving to finish", () => saves.active === 0);
  await wait(100);
}

async function drafts() {
  const dir = path.join(copy, "drafts");
  const files = await readdir(dir).catch(() => []);
  const all = await Promise.all(files.map(async (f) => JSON.parse(await readFile(path.join(dir, f), "utf8"))));
  return all.map((d) => [d.meta.title, d.body.trim()]).sort();
}

async function write(title, text) {
  await page.fill("#title", title);
  await page.click(".prose");
  await page.keyboard.press("ControlOrMeta+a");
  await page.keyboard.type(text);
}

const newPost = async (title, text) => {
  await page.click("#new-post");
  await write(title, text);
};

test("typing on during a slow first save keeps one draft, with the latest text", async () => {
  saves.mode = "hold";
  await newPost("First title", "First words.");
  await saveStarts(1);
  await write("Second title", "Second words.");
  await wait(AUTOSAVE + 300);
  release();
  await settled();
  assert.deepEqual(await drafts(), [["Second title", "Second words."]]);
});

test("asking to save again and again during a slow save keeps one draft, with the latest text", async () => {
  saves.mode = "hold";
  await newPost("Title 0", "Words 0.");
  for (const n of [1, 2, 3]) {
    await page.keyboard.press("ControlOrMeta+s");
    await write(`Title ${n}`, `Words ${n}.`);
  }
  await page.keyboard.press("ControlOrMeta+s");
  await saveStarts(1);
  release();
  await settled();
  assert.deepEqual(await drafts(), [["Title 3", "Words 3."]]);
});

test("leaving during a slow save and starting another post keeps both", async () => {
  saves.mode = "hold";
  await newPost("Post one", "Words of one.");
  await saveStarts(1);
  await page.click("#back");
  await wait(300);
  // The editor may wait for the save before it leaves, or leave at once.
  if (await page.isVisible("#write")) release();
  await page.waitForSelector("#new-post", { state: "visible" });
  await newPost("Post two", "Words of two.");
  release();
  await settled();
  await write("Post two", "More words of two.");
  await settled();
  assert.deepEqual(await drafts(), [["Post one", "Words of one."], ["Post two", "More words of two."]]);
});

test("leaving during a slow save and opening another draft keeps both", async () => {
  await newPost("Post one", "Words of one.");
  await settled();
  await page.click("#back");
  await page.waitForSelector("#new-post", { state: "visible" });
  saves.mode = "hold";
  const before = saves.started;
  await newPost("Post two", "Words of two.");
  await saveStarts(before + 1);
  await page.click("#back");
  await wait(300);
  if (await page.isVisible("#write")) release();
  await page.click("#draft-list .doc-link:text-is('Post one')");
  await until("the first post to open", async () => (await page.inputValue("#title")) === "Post one");
  release();
  await settled();
  await write("Post one", "More words of one.");
  await settled();
  assert.deepEqual(await drafts(), [["Post one", "More words of one."], ["Post two", "Words of two."]]);
});

for (const [mode, name] of [["refuse", "refused"], ["drop", "lost on the way"]]) {
  test(`Back after a save is ${name} keeps the text, and saves it once saving works`, async () => {
    saves.mode = mode;
    await newPost("Only copy", "Words saved nowhere else.");
    await page.click("#back");
    await settled();
    assert.ok(await page.isVisible("#write"), "the editor left the text it couldn't save");
    assert.equal(await page.inputValue("#title"), "Only copy");
    assert.equal((await page.innerText(".prose")).trim(), "Words saved nowhere else.");
    saves.mode = "pass";
    await page.click("#back");
    await page.waitForSelector("#new-post", { state: "visible" });
    assert.deepEqual(await drafts(), [["Only copy", "Words saved nowhere else."]]);
  });
}

test("discarding changes while they are being saved leaves no draft", async () => {
  await page.click("#post-list .doc-link:text-is('Made-up post')");
  await until("the post to open", async () => (await page.inputValue("#title")) === "Made-up post");
  await write("Made-up post", "A change.");
  await settled();
  await page.click("#back");
  await page.click("#post-list .doc-link:text-is('Made-up post')");
  const discard = page.getByRole("button", { name: "Discard my changes" });
  await discard.waitFor();
  assert.deepEqual(await drafts(), [["Made-up post", "A change."]]);

  saves.mode = "hold";
  const before = saves.started;
  await write("Made-up post", "Another change.");
  await saveStarts(before + 1);
  await discard.click();
  await wait(300);
  release();
  await settled();
  assert.deepEqual(await drafts(), []);
  assert.equal((await page.innerText(".prose")).trim(), "The published text.");
});
