import type { NextConfig } from "next";

// Static export: `next build` writes plain HTML/CSS/JS to `out/`,
// which Cloudflare serves as static assets (see wrangler.jsonc). Cache Components and Partial
// Prefetching are not supported with `output: "export"`, so they stay off.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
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
