/// <reference types="vite/client" />

// Injected at build time by vite.config.ts `define`
declare const __SITE_URL__: string;

declare module "virtual:image-sizes" {
  const sizes: Record<string, [width: number, height: number] | undefined>;
  export default sizes;
}
