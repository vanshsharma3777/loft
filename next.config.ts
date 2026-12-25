import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
   allowedDevOrigins: ["127.0.0.1", "192.168.1.5"],
};

export default nextConfig;
