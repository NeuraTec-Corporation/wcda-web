import type { NextConfig } from "next";

const isHostingerExport = process.env.WCDA_EXPORT_TARGET === "hostinger";

const nextConfig: NextConfig = {
  output: "export",
  ...(isHostingerExport ? { distDir: "out-hostinger" } : {}),
  trailingSlash: !isHostingerExport,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
