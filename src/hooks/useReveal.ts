import { useEffect } from "react";

const SELECTOR = ".reveal, .reveal-img, .card, .split";
const OBSERVED = ".reveal, .card, .split";
/** Share of the screen height an element has to rise above before it shows */
const LINE = 0.92;

/**
 * Adds the "in" class to animated elements as they scroll into view.
 * A MutationObserver picks up sections that arrive later (lazy chunks,
 * project pages), so components only need the class names.
 */
export function useReveal() {
  useEffect(() => {
    // Tells the fallback in index.html that the app is running
    document.documentElement.dataset.ready = "1";
    document.documentElement.classList.add("js");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = (el: Element) => el.classList.add("in");

    if (reduce || !("IntersectionObserver" in window)) {
      const all = () => document.querySelectorAll(SELECTOR).forEach(show);
      all();
      const mo = new MutationObserver(all);
      mo.observe(document.body, { childList: true, subtree: true });
      return () => mo.disconnect();
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }),
      { rootMargin: `0px 0px -${Math.round((1 - LINE) * 100)}% 0px`, threshold: 0 }
    );

    // Images start fully clipped, and an observer only sees the clipped shape: it
    // misses tilted ones and waits for the bottom edge of tall ones. Their layout
    // box ignores the clip, so check that instead.
    const showImages = () =>
      document.querySelectorAll(".reveal-img:not(.in)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * LINE && r.bottom > 0 && r.left < window.innerWidth && r.right > 0) show(el);
      });
    let queued = false;
    const onMove = () => {
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        showImages();
      });
    };
    // capture: also hears sideways scrolling inside the photo strips
    window.addEventListener("scroll", onMove, { passive: true, capture: true });
    window.addEventListener("resize", onMove);

    const scan = () => {
      document
        .querySelectorAll(`:is(${OBSERVED}):not(.in):not([data-watched])`)
        .forEach((el) => {
          el.setAttribute("data-watched", "");
          io.observe(el);
        });
      onMove();
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onMove, { capture: true });
      window.removeEventListener("resize", onMove);
    };
  }, []);
}
