// Writes the front matter of posts, notes, projects, visuals and commentaries.
import yaml from "js-yaml";

const FIELD_ORDER = ["title", "kind", "by", "source", "description", "level", "importance", "history", "tags", "project", "series", "visual", "status", "summary", "links"];

// Dates the site's templates read as dates.
const DATE_KEYS = ["date", "published", "archivedOn"];

const reads = (source) => {
  try {
    return yaml.load(source);
  } catch {
    return undefined;
  }
};

// Text goes in unquoted only where YAML gives the same text back. A title like
// 1984 or true would otherwise be read as a number or a yes/no value.
const SIMPLE = /^[A-Za-z0-9][\w .,'’()?!-]*$/;
const text = (s) => (SIMPLE.test(s) && reads(s) === s ? s : JSON.stringify(s));
const listItem = (s) => (SIMPLE.test(s) && reads(`[${s}]`)?.[0] === s ? s : JSON.stringify(s));
const value = (key, x) => (DATE_KEYS.includes(key) && /^\d{4}-\d{2}-\d{2}$/.test(x) ? x : text(x));

/** The YAML block at the top of a Markdown file, with its fields in a fixed order. */
export function frontMatter(meta) {
  const lines = [];
  const extra = Object.keys(meta).filter((k) => !FIELD_ORDER.includes(k) && !["date", "slug", "draft"].includes(k));
  for (const key of [...FIELD_ORDER, ...extra]) {
    const v = meta[key];
    if (v === undefined || v === null || v === "" || (Array.isArray(v) && !v.length)) continue;
    if (!Array.isArray(v) && typeof v === "object") {
      lines.push(`${key}:`);
      for (const [k, x] of Object.entries(v)) {
        if (x === undefined || x === null || x === "") continue;
        if (typeof x === "string" && x.includes("\n")) lines.push(`  ${k}: |-`, ...x.split("\n").map((l) => (l ? `    ${l}` : "")));
        else lines.push(`  ${k}: ${value(k, String(x))}`);
      }
    } else if (Array.isArray(v) && typeof v[0] === "object") {
      lines.push(`${key}:`);
      for (const item of v) {
        Object.entries(item).forEach(([k, x], i) => lines.push(`${i ? "    " : "  - "}${k}: ${value(k, String(x))}`));
      }
    } else if (Array.isArray(v)) lines.push(`${key}: [${v.map((t) => listItem(String(t))).join(", ")}]`);
    else if (typeof v === "string") lines.push(`${key}: ${text(v)}`);
    else lines.push(`${key}: ${JSON.stringify(v)}`);
  }
  return `---\n${lines.join("\n")}\n---\n\n`;
}
