import { componentsCatalog } from '@/lib/components-catalog';

import { ComponentGrid } from './component-widgets';
import { LocaleLink } from './locale-link';

interface RelatedComponentsProps {
  /** Component slug, e.g. `button`. */
  component: string;
  className?: string;
}

/** Up to 6 sibling components from the same category. */
export function RelatedComponents({
  className,
  component,
}: RelatedComponentsProps) {
  const current = componentsCatalog[component];

  if (!current) return null;

  const related = Object.values(componentsCatalog)
    .filter(
      (item) => item.slug !== component && item.category === current.category,
    )
    .slice(0, 6);

  if (related.length === 0) return null;

  return (
    <div className={className}>
      <h2 className="mb-4 text-xl font-semibold">Related components</h2>
      <ComponentGrid>
        {related.map((item) => (
          <LocaleLink
            key={item.slug}
            className="block rounded-lg border p-4 transition-colors hover:bg-muted/50"
            href={item.href}
          >
            <h3 className="mb-2 font-semibold">{item.title}</h3>
            <p className="text-sm text-muted">{item.description}</p>
          </LocaleLink>
        ))}
      </ComponentGrid>
    </div>
  );
}
