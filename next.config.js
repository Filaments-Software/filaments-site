import "./src/env.js";

import createMDX from "@next/mdx";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // `.mdx` joins the route extensions so wiki pages can be content files.
  pageExtensions: ["js", "jsx", "ts", "tsx", "mdx"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "localhost",
      },
      {
        protocol: "https",
        hostname: "vercel.app",
      },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
  env: {
    NEXT_PUBLIC_VERCEL_URL: process.env.VERCEL_URL,
  },
};

const withMDX = createMDX({});

/** @type {import('next').NextConfig} */
const config = withMDX(nextConfig);

// Turbopack is the default bundler in Next 16, but `@next/mdx` only registers
// its Turbopack rule when the `TURBOPACK` env var is set — which the CLI never
// sets on its own. Register the same rule here so a plain `next dev` and
// `next build` can both compile `.mdx`, and skip it when the plugin already
// did so the loader is not applied twice.
if (!process.env.TURBOPACK) {
  const mdxRule = {
    loaders: [
      {
        loader: "@mdx-js/loader",
        options: { providerImportSource: "next-mdx-import-source-file" },
      },
    ],
    as: "*.tsx",
    condition: { path: /\.mdx$/ },
  };

  config.turbopack = {
    ...config.turbopack,
    rules: {
      ...config.turbopack?.rules,
      "{*,next-mdx-rule}": [mdxRule],
    },
    resolveAlias: {
      ...config.turbopack?.resolveAlias,
      "next-mdx-import-source-file": "@vercel/turbopack-next/mdx-import-source",
    },
  };
}

export default config;
