import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML/CSS/JS to `out/`,
// which Cloudflare serves as static assets (see wrangler.jsonc). Cache Components and Partial
// Prefetching are not supported with `output: "export"`, so they stay off.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  // English and Spanish each have their own root layout (src/app/(en) and
  // src/app/(es)), so the 404 page is a stand-alone file: global-not-found.tsx.
  experimental: { globalNotFound: true },
  // Photos are resized ahead of time (npm run images); the loader picks the
  // copy that fits the screen. The widths must match scripts/images.mjs.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/imageLoader.ts",
    deviceSizes: [480, 768, 1200, 1920],
    imageSizes: [],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
