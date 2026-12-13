import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The share image reads these font files, so make sure they ship with the deployed route.
  outputFileTracingIncludes: {
    "/opengraph-image": ["./node_modules/@fontsource/instrument-serif/files/*.woff"],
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
