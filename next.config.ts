import type { NextConfig } from "next";

/** Set when the site is served from a sub-path, such as /velora-beauty on GitHub Pages. */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * The store is deployed as a static export (plain HTML/JS/CSS) to a static web host.
 * Images are therefore served as-is (they are pre-sized in public/images), and every route
 * is written as a folder with an index.html so any web server can serve it.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  // next/image does not add basePath to its src, so a sub-path build needs a loader that does.
  images: basePath
    ? { loader: "custom", loaderFile: "./src/lib/image-loader.ts" }
    : { unoptimized: true },
};

export default nextConfig;
