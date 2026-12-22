import test from "node:test";
import assert from "node:assert/strict";

let stored;
let quota = Infinity;
globalThis.chrome = {
  storage: {
    local: {
      get: async (defaults) => structuredClone({ ...defaults, ...stored }),
      set: async (values) => {
        if (JSON.stringify(values).length > quota) throw new Error("QUOTA_BYTES quota exceeded");
        stored = { ...stored, ...structuredClone(values) };
      },
    },
  },
  alarms: { create: async () => {}, clear: async () => {} },
};

// The part of the Web Locks API the extension uses, which Node 22 lacks.
const held = new Map();
const locks = {
  async request(name, options, run) {
    if (typeof options === "function") [options, run] = [{}, options];
    if (held.has(name) && options.ifAvailable) return run(null);
    while (held.has(name)) await held.get(name);
    let release;
    held.set(name, new Promise((r) => (release = r)));
    try {
      return await run({ name });
    } finally {
      held.delete(name);
      release();
    }
  },
};
Object.defineProperty(globalThis, "navigator", { value: { locks }, configurable: true });

const { keep, flush } = await import("../extension/send.js");
const later = (ms) => new Promise((r) => setTimeout(r, ms));
const urls = () => stored.waiting.map((c) => c.url);

test("a page kept while the list is being sent stays in the list", async () => {
  stored = { waiting: [{ url: "old", capturedAt: "1" }] };
  globalThis.fetch = async () => (await later(40), Promise.reject(new TypeError("Failed to fetch")));
  const sending = flush();
  await later(10);
  await keep({ url: "new", capturedAt: "2" });
  await sending;
  assert.deepEqual(urls(), ["old", "new"]);
});

test("two retries at once send each page once", async () => {
  stored = { waiting: [{ url: "one", capturedAt: "1" }, { url: "two", capturedAt: "2" }] };
  const sent = [];
  globalThis.fetch = async (_url, { body }) => (sent.push(JSON.parse(body).url), await later(20), { ok: true, json: async () => ({}) });
  await Promise.all([flush(), flush()]);
  assert.deepEqual(sent, ["one", "two"]);
  assert.deepEqual(urls(), []);
});

test("a page too big for Chrome's storage is kept without its HTML", async () => {
  stored = { waiting: [] };
  quota = 200;
  await keep({ url: "big", capturedAt: "1", html: "x".repeat(500) });
  quota = Infinity;
  assert.deepEqual(stored.waiting, [{ url: "big", capturedAt: "1", html: null, mode: "later" }]);
});
