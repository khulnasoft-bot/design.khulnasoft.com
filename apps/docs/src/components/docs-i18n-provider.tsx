'use client';

import { I18nProvider } from 'fumadocs-ui/contexts/i18n';
import { usePathname, useRouter } from 'next/navigation';
import * as React from 'react';

import { i18n } from '@/lib/i18n';

const LOCALES = [
  { locale: 'en', name: 'English' },
  { locale: 'bn', name: 'বাংলা' },
];

/** Provides fumadocs UI i18n context and locale switching for the docs shell. */
export function DocsI18nProvider({
  children,
  lang,
}: {
  children: React.ReactNode;
  lang: string;
}) {
  const pathname = usePathname() ?? '';
  const router = useRouter();

  const onLocaleChange = React.useCallback(
    (locale: string) => {
      const rest = pathname.replace(/^\/(en|bn)/, '');

      router.push(`/${locale}${rest || '/docs'}`);
    },
    [pathname, router],
  );

  return (
    <I18nProvider
      defaultLanguage={i18n.defaultLanguage}
      hideLocale={i18n.hideLocale}
      locale={lang}
      locales={LOCALES}
      onLocaleChange={onLocaleChange}
    >
      {children}
    </I18nProvider>
  );
}
