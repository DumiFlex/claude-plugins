#!/usr/bin/env node
/** Checks the list Claude reads: `node scripts/check.mjs`. Claude refuses the whole list when one entry is wrong. */
import { readFileSync } from "node:fs";

const FILE = ".claude-plugin/marketplace.json";
const NAME = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const problems = [];
const need = (ok, text) => { if (!ok) problems.push(text); };

const list = JSON.parse(readFileSync(FILE, "utf8"));
const readme = readFileSync("README.md", "utf8");
need(NAME.test(list.name ?? ""), "the list needs a name in lowercase with dashes");
need(typeof list.owner?.name === "string", "the list needs an owner with a name");
need(Array.isArray(list.plugins) && list.plugins.length > 0, "the list has no plugins");

const seen = new Set();
for (const plugin of list.plugins ?? []) {
  const name = plugin.name ?? "(no name)";
  need(NAME.test(name), `${name}: a plugin's name is lowercase with dashes`);
  need(!seen.has(name), `${name}: listed twice`);
  seen.add(name);
  need(plugin.description, `${name}: no description`);
  need(plugin.source, `${name}: no source`);
  if (plugin.source?.source === "git-subdir") {
    need(plugin.source.url && plugin.source.path, `${name}: git-subdir needs url and path`);
  }
  need(readme.includes(name), `${name}: the README doesn't mention it`);
}

for (const text of problems) console.error(`✗ ${text}`);
if (problems.length) process.exit(1);
console.log(`${FILE}: ${[...seen].join(", ")}`);
