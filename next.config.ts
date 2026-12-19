import type { NextConfig } from "next";

const RETIRED_MULTIMEDIA_SLUGS = [
  "hope-for-angels",
  "access-brand-identity",
  "purehubs-nutrition",
  "higher-than-limits",
  "college-of-engineering",
  "lvme-cafe",
  "bola-pickleball-ph",
  "franchising-ph",
] as const;

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return RETIRED_MULTIMEDIA_SLUGS.map((slug) => ({
      source: `/projects/${slug}`,
      destination: "https://creative.markyisulat.dev/work",
      permanent: true,
    }));
  },
};

export default nextConfig;
