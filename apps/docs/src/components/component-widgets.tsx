import type { ReactNode } from 'react';

import { LocaleLink } from './locale-link';

export function ComponentGrid({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 grid grid-cols-1 gap-4 md:grid-cols-2">{children}</div>
  );
}

export function ComponentCard({
  description,
  href,
  name,
}: {
  description: string;
  href: string;
  name: string;
}) {
  return (
    <LocaleLink
      className="block rounded-lg border p-4 transition-colors hover:bg-muted/50"
      href={href}
    >
      <h3 className="mb-2 font-semibold">{name}</h3>
      <p className="text-sm text-muted">{description}</p>
    </LocaleLink>
  );
}

/** Groups `ComponentCard`s under a category heading. */
export function ComponentsCategory({
  children,
  title,
}: {
  children: ReactNode;
  title?: string;
}) {
  return (
    <section className="my-8">
      {title ? <h2 className="mb-4 text-xl font-semibold">{title}</h2> : null}
      {children}
    </section>
  );
}
