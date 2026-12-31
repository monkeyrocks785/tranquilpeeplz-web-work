import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  /* Reference stylesheets are captured with WP query strings flattened into
     the filename (main.min.css_ver=4.12.7), so they have no real .css
     extension and would be served as application/octet-stream — which the
     browser refuses to apply as CSS. Force the MIME type. */
  headers: async () => [
    {
      source: "/ref-css/:path*",
      headers: [{ key: "Content-Type", value: "text/css; charset=utf-8" }],
    },
    {
      // Content-hashed-free but rarely changing captures: long cache, cheap
      // to invalidate via filename when an asset is regenerated.
      source: "/images/:path*",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, stale-while-revalidate=86400" },
      ],
    },
    {
      source: "/fonts/:path*",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ],
    },
  ],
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
