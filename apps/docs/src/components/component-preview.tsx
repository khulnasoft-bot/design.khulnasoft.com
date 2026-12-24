import * as React from 'react';

import { getDemo } from '@/demos';
import { cn } from '@/utils/cn';

import { ComponentPreviewContainer } from './component-preview-container';
import { ComponentSource } from './component-source';

export function ComponentPreviewFallback() {
  return (
    <div
      aria-hidden="true"
      className="my-4 h-[200px] animate-pulse rounded-lg border bg-muted/30"
    />
  );
}

export async function ComponentPreview({
  align: _align,
  className,
  description,
  hideCode = false,
  locale,
  minHeight,
  name,
  ...props
}: React.ComponentProps<'div'> & {
  align?: 'center' | 'start' | 'end';
  description?: string;
  hideCode?: boolean;
  locale?: string;
  minHeight?: string;
  name: string;
}) {
  const demo = getDemo(name, locale);

  if (!demo) {
    return (
      <div
        className={cn(
          'my-4 rounded-md border border-red-200 bg-red-50 p-4',
          className,
        )}
      >
        <p className="text-sm text-red-600">
          Component demo &quot;{name}&quot; not found. Make sure the demo is
          registered in <code>src/demos</code>.
        </p>
      </div>
    );
  }

  const Component = await demo.loader();

  return (
    <ComponentPreviewContainer
      className={className}
      description={description}
      hideCode={hideCode}
      minHeight={minHeight}
      name={name}
      {...props}
    >
      <Component />
      {!hideCode && (
        <ComponentSource locale={locale} name={name} title={name} />
      )}
    </ComponentPreviewContainer>
  );
}
