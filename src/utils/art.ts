// Deterministic helpers for the decorative graphics. Everything is seeded so
// the server prerender and the browser draw exactly the same shapes.

export const PALETTE = [
  "#C6B1DF",
  "#D6DDB5",
  "#E9B9C5",
  "#D9C9A7",
  "#4B263C",
  "#EFDFA0",
  "#9FAD6E",
  "#A98CCB",
] as const;

/** Small seeded random number generator (returns 0..1). */
export function rng(seed: string | number) {
  let h = 2166136261;
  for (const c of String(seed)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

/** SVG path for a starburst in a 200×200 box. */
export function burstPath(points = 14, inner = 0.55, seed: string | number = "b") {
  const r = rng(seed);
  const out: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const rad =
      i % 2 ? 100 * inner * (0.85 + r() * 0.3) : 100 * (0.82 + r() * 0.18);
    out.push(
      `${(100 + Math.cos(a) * rad).toFixed(1)},${(100 + Math.sin(a) * rad).toFixed(1)}`
    );
  }
  return `M${out.join("L")}Z`;
}
