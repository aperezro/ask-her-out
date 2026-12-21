import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  ...(process.env.NEXT_PUBLIC_BASE_PATH && {
    output: "export",
    distDir: process.env.PAGES_BUILD ? "out" : "game",
    basePath: process.env.NEXT_PUBLIC_BASE_PATH,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
};

export default nextConfig;
