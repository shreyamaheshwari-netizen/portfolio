import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

const ID = "virtual:image-sizes";
const dir = fileURLToPath(new URL("../src/assets/", import.meta.url));

/** Pixel size of a .webp or .jpg, read from its header. */
function sizeOf(b: Buffer): [number, number] | undefined {
  if (b.toString("latin1", 8, 12) === "WEBP") {
    const kind = b.toString("latin1", 12, 16);
    if (kind === "VP8X") return [b.readUIntLE(24, 3) + 1, b.readUIntLE(27, 3) + 1];
    if (kind === "VP8 ") return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (kind === "VP8L") {
      const bits = b.readUInt32LE(21);
      return [(bits & 0x3fff) + 1, ((bits >>> 14) & 0x3fff) + 1];
    }
  }
  if (b.readUInt16BE(0) === 0xffd8) {
    for (let i = 2; i < b.length - 9; i += 2 + b.readUInt16BE(i + 2)) {
      const m = b[i + 1];
      // Start-of-frame markers hold the size (C4, C8 and CC are other tables)
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m))
        return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
    }
  }
}

/** Exposes { "file.webp": [width, height] } for src/assets, so <img>s can reserve their space. */
export const imageSizes = (): Plugin => ({
  name: "image-sizes",
  resolveId: (id) => (id === ID ? `\0${ID}` : undefined),
  load(id) {
    if (id !== `\0${ID}`) return;
    const files = readdirSync(dir).filter((f) => /\.(webp|jpe?g)$/.test(f));
    return `export default ${JSON.stringify(
      Object.fromEntries(files.map((f) => [f, sizeOf(readFileSync(dir + f))]))
    )}`;
  },
});
