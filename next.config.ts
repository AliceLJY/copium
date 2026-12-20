import type { NextConfig } from "next";

// Static export (BYOK edition — no server, visitors bring their own
// OpenAI-compatible API key). Served at https://copium.aliceljy.xyz/ (Cloudflare);
// the old aliceljy.github.io/copium/ address redirects there.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
};

export default nextConfig;
