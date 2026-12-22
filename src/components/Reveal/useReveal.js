import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scroll reveal for the product kit and home sections. Elements stay visible
// in the prerendered HTML; only when JavaScript runs (html.js, set in
// index.html) do they start hidden and fade up as they enter the screen.
export const REVEAL_SELECTOR = [
  ".pp-section-head",
  ".pp-grid > *",
  ".pp-flow > *",
  ".pp-shot",
  ".pp-split > *",
  ".pp-stack > *",
  ".pp-table-wrap",
  ".pp-cta-box",
  ".pp-stat",
  ".partners-content",
].join(",");

export default function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const root = document.documentElement;
    const els = [...document.querySelectorAll(REVEAL_SELECTOR)].filter((el) => !el.classList.contains("is-in"));
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return undefined;
    }
    els.forEach((el) => {
      el.classList.add("reveal");
      const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => c.matches(REVEAL_SELECTOR)) : [];
      const i = Math.max(0, siblings.indexOf(el));
      if (siblings.length > 1) el.style.setProperty("--reveal-delay", `${Math.min(i, 6) * 90}ms`);
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    root.classList.add("reveal-ready");
    return () => io.disconnect();
  }, [pathname]);
}
