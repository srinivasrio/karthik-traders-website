import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    const legacyAeratorRedirects: Array<[string, string]> = [
      ['seaboss-2hp-4-paddle-hv13w', 'seaboss-4hp-sb-hv-14-w'],
      ['seaboss-2hp-4-paddle-hv13b', 'seaboss-4hp-sb-hv-14-b'],
      ['seaboss-2hp-4-paddle-pr14w', 'seaboss-4hp-sb-pr-14-w'],
      ['seaboss-2hp-4-paddle-pr14b', 'seaboss-4hp-sb-pr-14-b'],
      ['seaboss-2hp-4-paddle-pr14bss', 'seaboss-4hp-sb-pr-14-bx'],
      ['aqua-lion-2hp-4-paddle-wheel-aerator-set-pr-20-n-t', 'aqualion-4hp-aql-pr-14-bx'],
      ['aqualion-2hp-4-paddle-pr20b', 'aqualion-4hp-aql-pr-14-bx'],
      ['aqualion-2hp-4-paddle-pr20nb', 'aqualion-4hp-aql-pr-14-bx-ultra'],
    ];

    return legacyAeratorRedirects.map(([oldSlug, newSlug]) => ({
      source: `/aerator-sets/${oldSlug}`,
      destination: `/aerator-sets/${newSlug}`,
      permanent: true,
    }));
  },
  async headers() {
    return [
      {
        source: '/admin/:path*',
        headers: [
          { key: 'Cache-Control', value: 'private, no-cache, no-store, max-age=0, must-revalidate' },
        ],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 2592000,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: 'localhost',
      },
      {
        protocol: 'http',
        hostname: '72.61.250.231',
      },
      {
        protocol: 'http',
        hostname: 'karthiktraders.in',
      },
    ],
  },
  // Ensure we can use the self-hosted Supabase URL
  env: {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  },
  serverExternalPackages: ['@react-pdf/renderer'],
  experimental: {
    serverActions: {
      bodySizeLimit: '25mb',
    },
  },
};

export default nextConfig;
