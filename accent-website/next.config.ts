import type { NextConfig } from "next";

const isExport = process.env.NEXT_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isExport
    ? {
      output: "export",
      trailingSlash: true,
      images: {
        unoptimized: true,
      },
    }
    : {}),
};

export default nextConfig;
