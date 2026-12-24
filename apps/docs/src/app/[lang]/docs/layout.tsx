import type { ReactNode } from 'react';

import { DocsLayout } from 'fumadocs-ui/layouts/notebook';

import { DocsI18nProvider } from '@/components/docs-i18n-provider';
import { siteConfig } from '@/config/site';
import { source } from '@/lib/source';

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <DocsI18nProvider lang={lang}>
      <DocsLayout
        githubUrl={siteConfig.githubUrl}
        sidebar={{ defaultOpenLevel: 0 }}
        tree={source.getPageTree(lang)}
        nav={{
          title: siteConfig.name,
          url: `/${lang}/docs`,
        }}
      >
        {children}
      </DocsLayout>
    </DocsI18nProvider>
  );
}
