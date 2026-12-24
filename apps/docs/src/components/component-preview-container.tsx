'use client';

import * as React from 'react';
import { useState } from 'react';

import { cn } from '@/utils/cn';

interface ComponentPreviewContainerProps extends React.ComponentProps<'div'> {
  description?: string;
  hideCode?: boolean;
  minHeight?: string;
  name: string;
}

/** Block `href="#"` in previews so placeholder links don't scroll the docs page. */
function preventPlaceholderHashNavigation(
  event: React.MouseEvent<HTMLDivElement>,
) {
  const anchor = (event.target as HTMLElement).closest('a');

  if (!anchor) return;

  if (anchor.getAttribute('href') === '#') {
    event.preventDefault();
  }
}

export function ComponentPreviewContainer({
  children,
  className,
  description,
  hideCode = false,
  minHeight,
  name,
  ...props
}: React.PropsWithChildren<ComponentPreviewContainerProps>) {
  const [Demo, Code] = React.Children.toArray(children) as React.ReactElement[];
  const [tab, setTab] = useState<'code' | 'preview'>(
    hideCode ? 'preview' : 'code',
  );
  const showTabs = !hideCode && !!Code;

  return (
    <div
      className={cn(
        'not-prose component-preview-container my-4 overflow-hidden rounded-xl border',
        'bg-(--docs-demo) text-sm',
        className,
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 border-b px-3 py-1.5">
        <span className="truncate font-mono text-xs text-(--docs-fg-subtle)">
          {description ?? name}
        </span>
        {showTabs ? (
          <div className="flex shrink-0 items-center gap-1">
            {(['preview', 'code'] as const).map((value) => (
              <button
                key={value}
                aria-pressed={tab === value}
                type="button"
                className={cn(
                  'rounded-md px-2 py-0.5 text-xs font-medium transition-colors',
                  tab === value
                    ? 'bg-(--docs-item-active) text-(--docs-fg)'
                    : 'text-(--docs-fg-subtle) hover:text-(--docs-fg)',
                )}
                onClick={() => setTab(value)}
              >
                {value === 'preview' ? 'Preview' : 'Code'}
              </button>
            ))}
          </div>
        ) : null}
      </div>
      <div
        className="flex items-center justify-center p-6"
        style={minHeight ? { minHeight } : undefined}
        onClickCapture={preventPlaceholderHashNavigation}
      >
        {showTabs && tab === 'code' ? Code : Demo}
      </div>
    </div>
  );
}
