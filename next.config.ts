import type { NextConfig } from "next";

const backendUrl = (
  process.env.BACKEND_URL ??
  process.env.NEXT_PUBLIC_BACKEND_URL ??
  (process.env.NODE_ENV === "production"
    ? "https://rentora-api.uffmink.workers.dev"
    : "http://localhost:8787")
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io",
      },
      {
        protocol: "https",
        hostname: "*.ufs.sh",
      },
    ],
  },
  async rewrites() {
    return [
      // Auth stays first so the session cookie is set on the app origin.
      {
        source: "/api/auth/:path*",
        destination: `${backendUrl}/api/auth/:path*`,
      },
      {
        source: "/api/session",
        destination: `${backendUrl}/api/session`,
      },
      {
        source: "/api/properties",
        destination: `${backendUrl}/api/properties`,
      },
      {
        source: "/api/properties/:path*",
        destination: `${backendUrl}/api/properties/:path*`,
      },
      {
        source: "/api/favorites",
        destination: `${backendUrl}/api/favorites`,
      },
      {
        source: "/api/favorites/:path*",
        destination: `${backendUrl}/api/favorites/:path*`,
      },
      {
        source: "/api/requests/:path*",
        destination: `${backendUrl}/api/requests/:path*`,
      },
      {
        source: "/api/requests",
        destination: `${backendUrl}/api/requests`,
      },
      {
        source: "/api/admin/:path*",
        destination: `${backendUrl}/api/admin/:path*`,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
