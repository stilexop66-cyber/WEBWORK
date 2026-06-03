import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow up to 15MB request bodies for resume/file uploads
  experimental: {
    serverActions: {
      bodySizeLimit: "15mb",
    },
  },
};

export default nextConfig;
