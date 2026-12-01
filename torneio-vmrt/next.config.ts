import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    // Ativa o <ViewTransition> do React (View Transitions API) nas navegações
    viewTransition: true,
  },
};

export default nextConfig;
