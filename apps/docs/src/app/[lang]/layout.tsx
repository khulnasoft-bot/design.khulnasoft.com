import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { NextProvider } from 'fumadocs-core/framework/next';
import { ThemeProvider } from 'next-themes';

import { siteConfig } from '@/config/site';
import { i18n } from '@/lib/i18n';

import '../global.css';

export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  return (
    <html suppressHydrationWarning lang={lang === 'bn' ? 'bn' : 'en'}>
      <body className="flex min-h-screen flex-col font-sans">
        <NextProvider>
          <ThemeProvider enableSystem attribute="class" defaultTheme="system">
            {children}
          </ThemeProvider>
        </NextProvider>
      </body>
    </html>
  );
}

// Prerenders every route under `[lang]` for each locale at build time.
export function generateStaticParams() {
  return i18n.languages.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  description: siteConfig.description,
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.fullName,
    template: `%s | ${siteConfig.name}`,
  },
};

export const viewport: Viewport = {
  initialScale: 1,
  width: 'device-width',
};
