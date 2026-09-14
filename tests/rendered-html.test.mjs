import assert from "node:assert/strict";
import test from "node:test";
import { readFile, access } from "node:fs/promises";

test("production entry loads its assets under the GitHub Pages project path", async () => {
  const html = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
  assert.match(html, /<html lang="en">/);
  assert.match(html, /name="viewport"/);
  assert.match(html, /Preschool Teacher’s Emergency Brain/);
  const paths = [...html.matchAll(/(?:src|href)="(\/preschool-emergency-brain\/[^"]+)"/g)].map(match => match[1]);
  assert.ok(paths.some(path => path.endsWith(".js")));
  assert.ok(paths.some(path => path.endsWith(".css")));
  for (const path of paths) await access(new URL("../dist/" + path.replace("/preschool-emergency-brain/", ""), import.meta.url));
});
