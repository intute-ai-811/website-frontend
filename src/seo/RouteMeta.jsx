import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getRouteMeta, canonicalUrl, DEFAULT_IMAGE } from "./routes";

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

const setCanonical = (href) => {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
};

// Keeps <title>, description, canonical and social tags in sync on client-side navigation.
// The first page load already has them baked in by scripts/prerender.js.
export default function RouteMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    document.title = meta.title;
    setMeta("name", "description", meta.description);
    setMeta("name", "robots", meta.noindex ? "noindex, follow" : "index, follow");
    setMeta("property", "og:title", meta.title);
    setMeta("property", "og:description", meta.description);
    setMeta("property", "og:type", meta.type || "website");
    setMeta("property", "og:image", meta.image || DEFAULT_IMAGE);
    setMeta("name", "twitter:image", meta.image || DEFAULT_IMAGE);
    setMeta("name", "twitter:title", meta.title);
    setMeta("name", "twitter:description", meta.description);
    if (meta.path) {
      setMeta("property", "og:url", canonicalUrl(meta.path));
      setCanonical(canonicalUrl(meta.path));
    }
  }, [pathname]);

  return null;
}
