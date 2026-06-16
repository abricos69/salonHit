/** @type {import('next').NextConfig} */

// On GitHub Pages the site is served from /<repo>, so a base path is required.
// Set NEXT_PUBLIC_BASE_PATH=/salonHit in CI; left empty for local dev (root).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: basePath || undefined,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
