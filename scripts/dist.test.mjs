// Smoke tests for the production build. Run after `npm run build`.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, access } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const html = await readFile(new URL("index.html", dist), "utf8");

test("home page is prerendered with every section", () => {
  for (const id of ['id="top"', 'id="skills"', 'id="work"', 'id="videography"', 'id="handmade"', 'id="about"', 'id="contact"']) {
    assert.ok(html.includes(id), `missing ${id}`);
  }
  assert.ok(html.includes("Shreya"), "name missing");
  assert.ok(!html.includes("section-skeleton"), "skeleton fallback leaked into the prerender");
});

test("contact details are present", () => {
  assert.ok(html.includes("shreya.maheshwari@nift.ac.in"));
  assert.ok(html.includes("instagram.com/_lazyloop"));
  assert.ok(html.includes("behance.net/shreyamaheshw18"));
  assert.ok(html.includes("linkedin.com/in/shreyamaheshwari13"));
});

test("JSON-LD and canonical URL are filled in", () => {
  assert.ok(html.includes('application/ld+json'));
  assert.ok(!html.includes("%SITE_URL%"));
});

test("sections are split into lazy chunks", async () => {
  const js = (await readdir(new URL("assets/", dist))).filter((f) => f.endsWith(".js"));
  assert.ok(js.length >= 5, `expected several JS chunks, got ${js.length}`);
});

test("static files exist", async () => {
  for (const f of ["sitemap.xml", "robots.txt", "favicon.svg", ".nojekyll"]) {
    await access(new URL(f, dist));
  }
});
