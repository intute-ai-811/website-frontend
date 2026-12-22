# Intute.ai website

Marketing site for Intute.ai Technologies Pvt Ltd, live at **https://www.intute.in**.

React 19 + Vite 6, React Router 7, Framer Motion, Bootstrap 5.

## Commands

```bash
npm install
npm run dev      # dev server on http://localhost:5173
npm run build    # production build into dist/ (see "Build" below)
npm run preview  # serve dist/ locally
npm run lint
```

The contact form posts to `/api/contact`, which is handled by the separate backend.
In dev, Vite forwards `/api` to `http://localhost:3000`. To change that, put
`API_PROXY_TARGET=http://your-backend:port` in `.env.local`.

## Build

`npm run build` does three things:

1. `vite build`: the normal client bundle.
2. `vite build --ssr src/entry-server.jsx`: a server copy of the app, used only at build time.
3. `node scripts/prerender.js`: renders every page in `src/seo/routes.js` to static HTML
   (`dist/about.html`, `dist/products/veloconnect-lite.html`, ...), with its own title,
   description, canonical URL and social tags, plus `dist/404.html` and `dist/sitemap.xml`.

Search engines and AI crawlers that don't run JavaScript therefore still see each page's
full content.

## Adding a page

1. Add the `<Route>` in `src/App.jsx`.
2. Add an entry (path, title, description, changefreq, priority) in `src/seo/routes.js`.
   That gives it a prerendered HTML file, correct meta tags and a sitemap entry.
3. If it matters to AI assistants, add a line to `public/llms.txt`.

## SEO and AI files

| File | Purpose |
|---|---|
| `src/seo/routes.js` | Titles, descriptions and sitemap settings for every page |
| `src/seo/RouteMeta.jsx` | Updates the tags when the user navigates inside the app |
| `index.html` | Shared tags: Open Graph image, Twitter card, Organization JSON-LD |
| `public/robots.txt` | Allows all search engines and AI crawlers; points to the sitemap |
| `public/llms.txt` | Plain-text summary of the company and products for LLMs |
| `public/og-image.png` | 1200×630 image shown when links are shared |

## Deploy

Pushing to `main` runs `.github/workflows/frontend-docker.yml`: it builds the Docker image
(`Dockerfile`, served by nginx with `nginx.conf`), pushes `intuteai/website-frontend:latest`
to Docker Hub and restarts the `frontend` container on the VPS. It can also be run by hand
from the Actions tab.

`nginx.conf` serves `/about` from `about.html`, redirects `/about/` to `/about`, returns a
real 404 page for unknown URLs and caches hashed files in `/assets/` for a year.
