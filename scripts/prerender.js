// Build step after `vite build` + `vite build --ssr`:
// writes a static HTML file per route (so crawlers and AI tools that don't run
// JavaScript still see real content and correct meta tags), a 404.html and sitemap.xml.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

const { render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
const { routes, notFoundMeta, canonicalUrl, SITE_URL, DEFAULT_IMAGE } = await import(
  pathToFileURL(path.join(root, "src/seo/routes.js")).href
);

const template = fs.readFileSync(path.join(dist, "index.html"), "utf-8");

const esc = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const headFor = (meta) => {
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="robots" content="${meta.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    `<meta property="og:type" content="${meta.type || "website"}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta property="og:image" content="${esc(meta.image || DEFAULT_IMAGE)}" />`,
    `<meta name="twitter:image" content="${esc(meta.image || DEFAULT_IMAGE)}" />`,
  ];
  if (meta.jsonLd) {
    // "<" escaped so a value can never close the script tag
    tags.push(`<script type="application/ld+json">${JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c")}</script>`);
  }
  if (meta.path) {
    tags.push(`<link rel="canonical" href="${canonicalUrl(meta.path)}" />`);
    tags.push(`<meta property="og:url" content="${canonicalUrl(meta.path)}" />`);
  }
  return tags.join("\n    ");
};

const page = (url, meta) => {
  const html = render(url);
  return template
    .replace(/<!--app-head-->[\s\S]*?<!--\/app-head-->/, headFor(meta))
    .replace("<!--app-html-->", html);
};

// "/" -> index.html, "/about" -> about.html, "/products/x" -> products/x.html
// (nginx serves them via try_files $uri $uri.html)
for (const r of routes) {
  const file = r.path === "/" ? "index.html" : `${r.path.slice(1)}.html`;
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, page(r.path, r));
  console.log(`prerendered ${r.path} -> ${file}`);
}

fs.writeFileSync(path.join(dist, "404.html"), page("/404", notFoundMeta));
console.log("prerendered 404.html");

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${canonicalUrl(r.path)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(1)}</priority>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
console.log(`sitemap.xml: ${routes.length} URLs on ${SITE_URL}`);

fs.rmSync(ssrDir, { recursive: true, force: true });
