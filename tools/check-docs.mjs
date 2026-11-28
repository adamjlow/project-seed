#!/usr/bin/env node
// Checks that the listed docs exist and that every relative Markdown link resolves.
// Usage: node scripts/check-docs.mjs <file-or-dir>...   (external links are not fetched)
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const targets = process.argv.slice(2);
if (targets.length === 0) {
  console.error("Usage: check-docs.mjs <file-or-dir>...");
  process.exit(2);
}

const problems = [];
const files = new Set();

function collect(p) {
  if (statSync(p).isDirectory()) {
    for (const entry of readdirSync(p).sort()) {
      if (entry === "node_modules" || entry.startsWith(".")) continue;
      collect(path.join(p, entry));
    }
  } else if (p.endsWith(".md")) {
    files.add(p);
  }
}

for (const target of targets) {
  if (!existsSync(target)) problems.push(`missing required path: ${target}`);
  else collect(target);
}

const LINK = /!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)|^\s*\[[^\]]+\]:\s*<?(\S+?)>?(?:\s|$)/gm;
const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i;

for (const file of [...files].sort()) {
  const text = readFileSync(file, "utf8")
    .replace(/^(```|~~~)[\s\S]*?^\1/gm, "") // fenced code blocks
    .replace(/`[^`\n]*`/g, ""); // inline code
  for (const match of text.matchAll(LINK)) {
    const raw = match[1] ?? match[2];
    if (!raw || EXTERNAL.test(raw)) continue;
    const target = decodeURIComponent(raw.split("#")[0].split("?")[0]);
    if (target === "") continue;
    const resolved = path.resolve(path.dirname(file), target);
    if (!existsSync(resolved)) problems.push(`${file}: broken link -> ${raw}`);
  }
}

if (problems.length > 0) {
  console.error(problems.map((p) => `✗ ${p}`).join("\n"));
  console.error(
    `\n${problems.length} documentation problem(s). Links are checked only for files inside the repo.`,
  );
  process.exit(1);
}
console.log(`✓ ${files.size} Markdown files checked; required docs present and relative links resolve.`);
