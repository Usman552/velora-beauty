import type { NextConfig } from "next";

/**
 * The store is deployed as a static export (plain HTML/JS/CSS) to a static web host.
 * Images are therefore served as-is (they are pre-sized in public/images), and every route
 * is written as a folder with an index.html so any web server can serve it.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
