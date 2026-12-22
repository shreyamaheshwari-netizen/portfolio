# Shreya Maheshwari — Portfolio

Personal portfolio of **Shreya Maheshwari**, Fashion Communication student
(Bachelor of Design, Semester 4) at NIFT Jodhpur.

A playful, editorial, digital-scrapbook site: oversized type, stickers,
doodles, grain and halftone textures, scroll reveals, parallax and a
case-study page for every project.

## Stack

- React 19 + TypeScript, built with Vite
- SCSS, one stylesheet per component
- Self-hosted fonts via Fontsource (Unbounded, Instrument Serif, DM Sans, Caveat)
- Lazy loading: Skills, Work, About, Contact and project pages are split into
  their own chunks with `React.lazy` + `Suspense`; real images use
  `loading="lazy"`
- Build-time prerender so the full page is in the HTML for search engines
- GitHub Pages deploy via `gh-pages` and GitHub Actions

## Getting started

```bash
npm install
npm run dev        # local dev server
npm run build      # typecheck, build, prerender into dist/
npm run preview    # serve the production build
npm test           # smoke tests on dist/
npm run lint
```

## Folder structure

```
src/
  App.tsx, App.scss       page layout, global tokens, textures, animations
  Root.tsx, main.tsx      client entry (hydrates the prerendered HTML)
  entry-server.tsx        build-time prerender entry
  data/profile.ts         ALL content: name, links, skills, tools, projects
  hooks/                  useReveal, useParallax, useHashRoute
  utils/art.ts            seeded helpers for starbursts and placeholders
  components/
    navbar/ hero/ marquee/ intro/ skills/ work/ about/ contact/ footer/
    projectPage/          case-study page (brief → research → concept → process → outcome)
    placeholder/          stand-in artwork; pass `src` to show a real image
    decor/ cursor/ skeleton/
scripts/
  prerender.mjs           injects HTML, JSON-LD, sitemap, robots, CNAME
  dist.test.mjs           build smoke tests
```

## Editing content

- **Text, links, skills, tools:** `src/data/profile.ts`.
- **Light/dark:** light is the default; dark colours are in `src/theme.scss`.
- **Projects:** edit the `projects` array in the same file. Each project gets
  its own page at `#work-<slug>`.
- **Photos:** put images in `src/assets/`, import them, and pass them as `src`
  to the `Placeholder` component (hero cutout in `hero.tsx`, portrait in
  `about.tsx`, project covers via the `cover` field in `profile.ts`).

## Deploying to GitHub Pages

1. Push this folder to https://github.com/shreyamaheshwari-netizen/portfolio.
2. Pushing to `main` runs `.github/workflows/ci.yml`, which builds and pushes
   `dist/` to the `gh-pages` branch. (Or run `npm run deploy` locally.)
3. Repository Settings → Pages → Source: "Deploy from a branch", branch
   `gh-pages`, folder `/ (root)`.
4. The site is at `https://shreyamaheshwari-netizen.github.io/portfolio/`. If the
   repo moves, change `GITHUB_USER` and `REPO` in `vite.config.ts`.

## Moving to a custom domain later

1. Set `CUSTOM_DOMAIN` in `vite.config.ts` to the real domain.
2. In the workflow, change `BUILD_SCRIPT` to `build:domain` (or run
   `npm run deploy:domain`). This builds at the root path and adds a `CNAME`.
3. At the domain registrar, add the DNS records GitHub Pages shows, then tick
   "Enforce HTTPS" in Settings → Pages.

Project routes use the URL hash, so nothing else needs to change.
