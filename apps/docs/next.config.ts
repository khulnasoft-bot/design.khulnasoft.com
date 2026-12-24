import type { NextConfig } from 'next';

import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

const config: NextConfig = {
  compress: true,
  experimental: {
    optimizePackageImports: [
      '@khulnasoft/react',
      '@khulnasoft/styles',
      '@iconify/react',
      'fumadocs-ui',
      'fumadocs-core',
      'react-aria-components',
    ],
  },
  reactStrictMode: true,
  async redirects() {
    return [{ destination: '/en/docs', permanent: false, source: '/' }];
  },
  async rewrites() {
    return [
      {
        destination: '/llms.mdx/:lang/:path*',
        source: '/:lang(en|bn)/docs/:path*.mdx',
      },
    ];
  },
  transpilePackages: ['@khulnasoft/react', '@khulnasoft/styles'],
  typedRoutes: true,
};

export default withMDX(config);
