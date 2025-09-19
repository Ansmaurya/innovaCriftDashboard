import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    images: {
    domains: ["raw.githubusercontent.com"], // <-- add this
  },
};

export default nextConfig;
