import type { MetadataRoute } from 'next';

import { siteConfig } from '@/config/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      allow: '/',
      disallow: [
        '/llms.mdx/',
        '/llms.txt',
        '/llms-full.txt',
        '/llms-components.txt',
      ],
    },
    sitemap: `${siteConfig.siteUrl}/sitemap.xml`,
  };
}
