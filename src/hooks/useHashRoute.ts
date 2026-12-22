import { useSyncExternalStore } from "react";

// Hash-based routing (#work-<slug>) works on GitHub Pages and any static
// host with no server rewrites, and survives a move to a custom domain.
const subscribe = (cb: () => void) => {
  window.addEventListener("hashchange", cb);
  return () => window.removeEventListener("hashchange", cb);
};

/** Current location hash without the "#". Empty during the prerender. */
export function useHashRoute() {
  return useSyncExternalStore(
    subscribe,
    () => window.location.hash.slice(1),
    () => ""
  );
}
