import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return ["philosophy", "practice", "breath-and-meditation", "programmes"].map((section) => ({
      source: `/${section}/:path*`,
      destination: "/",
      permanent: false,
    }));
  },
  async headers() {
    return ["philosophy", "practice", "breath-and-meditation", "programmes"].map((section) => ({
      source: `/${section}/:path*`,
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }));
  },
};

export default nextConfig;
