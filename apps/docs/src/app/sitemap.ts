import type { MetadataRoute } from 'next';

import { siteConfig } from '@/config/site';
import { i18n } from '@/lib/i18n';
import { source } from '@/lib/source';

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = i18n.languages.flatMap((lang) =>
    source.getPages(lang).map((page) => ({
      url: `${siteConfig.siteUrl}${page.url}`,
    })),
  );

  return [
    { url: `${siteConfig.siteUrl}/en/docs` },
    { url: `${siteConfig.siteUrl}/bn/docs` },
    ...pages,
  ];
}
