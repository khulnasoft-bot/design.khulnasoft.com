'use client';

import { usePathname } from 'next/navigation';
import * as React from 'react';

import { i18n } from '@/lib/i18n';
import { cn } from '@/utils/cn';

interface LocaleLinkProps extends React.ComponentProps<'a'> {
  href: string;
}

/**
 * Link that keeps the current locale prefix for internal docs URLs.
 * External URLs and already-localized paths pass through unchanged.
 */
export function LocaleLink({ className, href, ...props }: LocaleLinkProps) {
  const pathname = usePathname() ?? '';
  const locale = i18n.languages.find((lang) =>
    pathname.startsWith(`/${lang}/`),
  );
  const resolved = React.useMemo(() => {
    if (!locale) return href;
    if (!href.startsWith('/')) return href;
    if (
      href.startsWith(`/${locale}/`) ||
      href.startsWith('/api') ||
      href.startsWith('/_next')
    ) {
      return href;
    }
    if (i18n.languages.some((lang) => href.startsWith(`/${lang}/`)))
      return href;

    return `/${locale}${href}`;
  }, [href, locale]);

  const isExternal = resolved.startsWith('http');

  return (
    <a
      className={cn('text-fd-primary underline underline-offset-4', className)}
      href={resolved}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      target={isExternal ? '_blank' : undefined}
      {...props}
    />
  );
}
