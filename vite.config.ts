import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { imageSizes } from "./scripts/imageSizesPlugin";

// https://vite.dev/config/
// Future personal domain (placeholder until bought). The only place to change
// it: the CNAME, canonical/OG tags, sitemap and JSON-LD follow.
const CUSTOM_DOMAIN = "shreyamaheshwari.com";

// `npm run build` / `deploy` -> GitHub Pages at <user>.github.io/portfolio/
// `npm run build:domain` / `deploy:domain` -> https://CUSTOM_DOMAIN/ (root base)
const GITHUB_USER = "shreyamaheshwari-netizen";
const REPO = "portfolio";
const useCustomDomain = process.env.VITE_CUSTOM_DOMAIN === "true";
const base = useCustomDomain ? "/" : `/${REPO}/`;

// Absolute URL of the deployed site; used for canonical/OG tags, the
// sitemap and JSON-LD so they always match where the site lives.
const siteUrl = useCustomDomain
  ? `https://${CUSTOM_DOMAIN}/`
  : `https://${GITHUB_USER}.github.io/${REPO}/`;

const PRELOAD_FONTS = [
  /unbounded-latin-900-normal-.*\.woff2$/,
  /instrument-serif-latin-400-italic-.*\.woff2$/,
  /dm-sans-latin-400-normal-.*\.woff2$/,
];

export default defineConfig({
  plugins: [
    react(),
    imageSizes(),
    {
      name: "site-url",
      transformIndexHtml: (html) => html.replaceAll("%SITE_URL%", siteUrl),
    },
    {
      // Preload the fonts used above the fold (hero name + body text) so
      // they arrive with the CSS instead of after it. Filenames are hashed,
      // so they're looked up in the final bundle.
      name: "preload-hero-fonts",
      transformIndexHtml: {
        order: "post",
        handler: (_html, ctx) =>
          Object.keys(ctx.bundle ?? {})
            .filter((file) => PRELOAD_FONTS.some((re) => re.test(file)))
            .map((file) => ({
              tag: "link",
              attrs: {
                rel: "preload",
                as: "font",
                type: "font/woff2",
                href: `${base}${file}`,
                crossorigin: "",
              },
              injectTo: "head" as const,
            })),
      },
    },
  ],
  base,
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
  },
});
