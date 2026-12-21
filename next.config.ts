import type { NextConfig } from "next";

const isPages = process.env.GITHUB_PAGES === "true";
const repo = "GymBoom";

const nextConfig: NextConfig = {
  // Export statico + base path solo per il deploy su GitHub Pages
  ...(isPages && {
    output: "export",
    basePath: `/${repo}`,
    assetPrefix: `/${repo}/`,
    trailingSlash: true,
  }),
  cacheComponents: !isPages, // non supportato con output: export
  partialPrefetching: !isPages,
  images: {
    unoptimized: isPages, // l'ottimizzazione di next/image richiede un server
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
    ],
    qualities: [75, 85],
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
