import test from "node:test";
import assert from "node:assert/strict";
import yaml from "js-yaml";
import { frontMatter } from "../editor/frontmatter.js";

const read = (meta) => yaml.load(frontMatter(meta).replace(/^---\n|---\n\n$/g, ""));

test("text that looks like another YAML type is read back as text", () => {
  for (const title of ["1984", "3.16", "1e3", "0x10", "true", "null", "2026-10-01", "On Romans 8", "Faith, hope and love", "Why?", "- a dash", "Law: a note", "Ends in a space "]) {
    assert.deepEqual(read({ title, tags: [title, "theology/church"], source: { title } }), { title, tags: [title, "theology/church"], source: { title } });
  }
});

test("everyday titles and dates stay unquoted", () => {
  const out = frontMatter({
    title: "Faith, hope and love",
    history: [{ level: "explored", date: "2026-10-01" }],
    source: { published: "2026-09-30" },
  });
  assert.equal(out, "---\ntitle: Faith, hope and love\nsource:\n  published: 2026-09-30\nhistory:\n  - level: explored\n    date: 2026-10-01\n---\n\n");
});
