import sizes from "virtual:image-sizes";

const urls = import.meta.glob("../assets/*.{webp,jpg,jpeg}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const byUrl = new Map(
  Object.entries(urls).map(([path, url]) => [url, sizes[path.split("/").pop()!]])
);

/** Width and height for an <img>, so the browser keeps its space while it loads. */
export function imageSize(src: string): { width?: number; height?: number } {
  const s = byUrl.get(src);
  return s ? { width: s[0], height: s[1] } : {};
}
