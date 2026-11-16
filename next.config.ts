import type { NextConfig } from "next";

// GitHub Pages serves a project site from /<repo>/; the deploy workflow passes
// that prefix here. Leave it empty for a custom domain or a user/org site.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
