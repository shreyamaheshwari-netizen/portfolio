// Injects the prerendered app HTML into dist/index.html so crawlers that
// don't run JavaScript see the full page content, then writes JSON-LD, the
// sitemap, robots.txt and (for custom-domain builds) the CNAME. Runs after
// both builds.
import { readFile, readdir, writeFile, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const dist = `${root}dist`;
const indexPath = `${dist}/index.html`;
const ssrDir = `${root}dist-ssr`;

const { render, profile, siteUrl } = await import(`${ssrDir}/entry-server.js`);
const appHtml = await render();

const abs = (path) => new URL(path, siteUrl).href;

// ── JSON-LD Person schema ─────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.headline,
  description: profile.intro,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  sameAs: profile.socials.map((s) => s.url),
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: `National Institute of Fashion Technology, ${profile.college.replace("NIFT ", "")}`,
    url: profile.collegeUrl,
  },
  knowsLanguage: profile.languages,
  knowsAbout: profile.skills,
};
// Escape "<" so content can never close the script tag early
const jsonLdTag = `<script type="application/ld+json">${JSON.stringify(
  jsonLd
).replace(/</g, "\\u003c")}</script>`;

// ── Sitemap and robots ────────────────────────────────────────────────
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`;
const robots = `User-agent: *
Allow: /

Sitemap: ${abs("sitemap.xml")}
`;

// ── Styles for the lazy home sections ─────────────────────────────────
// Their HTML is prerendered, but their CSS would only arrive with the JS
// chunks; until then unstyled pieces would sit on top of the hero.
const assets = await readdir(`${dist}/assets`);
const base = new URL(siteUrl).pathname;
const sectionCss = ["skills", "work", "about", "contact"]
  .map((name) => {
    const file = assets.find((f) => f.startsWith(`${name}-`) && f.endsWith(".css"));
    if (!file) throw new Error(`prerender: no CSS found for the ${name} section`);
    return `<link rel="stylesheet" crossorigin href="${base}assets/${file}">`;
  })
  .join("\n    ");

// ── Write everything ──────────────────────────────────────────────────
const template = await readFile(indexPath, "utf8");
const placeholder = '<div id="root"></div>';
if (!template.includes(placeholder)) {
  throw new Error(`prerender: "${placeholder}" not found in dist/index.html`);
}

await writeFile(
  indexPath,
  template
    .replace("</head>", `    ${sectionCss}\n    ${jsonLdTag}\n  </head>`)
    .replace(placeholder, `<div id="root">${appHtml}</div>`)
);
await Promise.all([
  writeFile(`${dist}/sitemap.xml`, sitemap),
  writeFile(`${dist}/robots.txt`, robots),
  // Disable Jekyll on GitHub Pages so every file is served as-is
  writeFile(`${dist}/.nojekyll`, ""),
]);

// Custom-domain builds ship a CNAME so GitHub Pages keeps the domain;
// gh-pages replaces the whole branch on deploy and would otherwise drop it.
const host = new URL(siteUrl).hostname;
if (!host.endsWith(".github.io")) {
  await writeFile(`${dist}/CNAME`, `${host}\n`);
}
await rm(ssrDir, { recursive: true, force: true });

console.log(
  `prerender: injected ${(appHtml.length / 1024).toFixed(1)} kB of HTML; wrote JSON-LD, sitemap.xml, robots.txt`
);
