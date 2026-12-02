import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // GitHub Pages only serves static files, so build plain HTML/CSS/JS into `out/`.
  output: "export",
  // Emit /work/slug/index.html so GitHub Pages serves /work/slug/ without a server.
  trailingSlash: true,
  // The built-in image optimizer needs a server; serve images as-is.
  images: { unoptimized: true },
  // Cache Components / Partial Prefetching need a server, so they stay off for a static export.
  cacheComponents: false,
  partialPrefetching: false,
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
