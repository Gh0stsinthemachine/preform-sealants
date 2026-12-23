import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: the build writes plain files to `out/`, which Cloudflare serves without a server.
  output: "export",
};

export default nextConfig;
