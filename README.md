# SustainEcoNew

Website for **SustainEco Systems & Services** — environmental solutions across
waste management, recycling and EPR, legacy waste, climate, ESG and digital
systems.

Live: https://sustainecosystems.github.io/SustainEcoNew/

## Stack

- React 18 + React Router 6
- Vite 6
- Tailwind CSS v4
- lucide-react icons, framer-motion, @react-map/india

## Getting started

```bash
npm install
npm run dev
```

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the dev server on http://localhost:5173 |
| `npm run build` | Production build into `dist/` (also writes the SPA `404.html`) |
| `npm run preview` | Serve the production build locally |
| `npm run deploy` | Build and publish `dist/` to the `gh-pages` branch |

## Project structure

```
src/
  data/         All site copy, taken from the brand & content document
  components/   Layout, header, footer, shared UI and content blocks
  pages/        One file per route
  assets/images Photographs used by the site
```

Site copy lives in `src/data/` rather than in components, so wording can be
updated without touching layout code.

## Deployment notes

The site is served from a sub-path (`/SustainEcoNew/`), so:

- `vite.config.js` sets `base` to that path.
- `BrowserRouter` uses `basename={import.meta.env.BASE_URL}`.
- `scripts/spa-fallback.mjs` copies `index.html` to `404.html` after each build,
  so deep links such as `/services/environmental` resolve on GitHub Pages.

Changing the repository name means updating `base` in `vite.config.js`.

## Content status

Some content is still marked for confirmation in the source document and should
be checked before a public launch:

- Advisory board profiles are placeholders.
- Client logos are shown as text until written permission is confirmed.
- "Private Limited" and the CIN are hidden behind `company.incorporated` in
  `src/data/site.js`; set it to `true` after incorporation.
- The contact and newsletter forms validate locally but are not wired to a
  backend yet.
