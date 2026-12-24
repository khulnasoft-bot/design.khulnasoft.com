import { cn } from '@/utils/cn';

interface ColorItem {
  cssValue?: string;
  label: string;
  tooltip?: string;
  variable: string;
}

/**
 * Renders a row of color swatches driven by `var(--token)` values.
 *
 * Any prop ending in `Tooltip` is treated as a CSS declaration for the
 * swatch whose name is the prop name minus the `Tooltip` suffix — this is
 * also what `packages/react/scripts/build-docs.mjs` extracts when
 * generating the agent-facing Markdown docs.
 */
export function ColorSection({
  className,
  items = [],
  name,
  ...props
}: {
  className?: string;
  items?: ColorItem[];
  name: string;
} & Record<string, unknown>) {
  // Props shaped like `backgroundTooltip="--background: oklch(...)"` become
  // swatches named `background` showing `var(--background)`.
  const tooltipItems: ColorItem[] = Object.entries(props)
    .filter(
      ([key, value]) => key.endsWith('Tooltip') && typeof value === 'string',
    )
    .map(([key, value]) => {
      const token = key.slice(0, -'Tooltip'.length);

      return {
        label: token,
        tooltip: value as string,
        variable: `--${token}`,
      };
    });

  const allItems = [...items, ...tooltipItems];

  if (allItems.length === 0) return null;

  return (
    <section className={cn('my-6', className)}>
      <h3 className="mb-3 text-base font-semibold">{name}</h3>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {allItems.map((item) => (
          <div
            key={item.variable}
            className="overflow-hidden rounded-lg border"
            title={item.tooltip}
          >
            <div
              className="h-12 w-full border-b"
              style={{ backgroundColor: `var(${item.variable})` }}
            />
            <div className="px-2 py-1.5">
              <p className="truncate font-mono text-xs">{item.variable}</p>
              {item.cssValue ? (
                <p className="truncate font-mono text-[10px] text-muted">
                  {item.cssValue}
                </p>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
