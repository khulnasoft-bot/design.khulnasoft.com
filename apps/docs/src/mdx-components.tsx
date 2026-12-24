import type { MDXComponents } from 'mdx/types';
import type { ReactNode } from 'react';

import * as TabsComponents from 'fumadocs-ui/components/tabs';
import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Suspense } from 'react';

import { CollapsibleCode } from '@/components/collapsible-code';
import { ColorSection } from '@/components/color-section';
import {
  ComponentPreview,
  ComponentPreviewFallback,
} from '@/components/component-preview';
import {
  ComponentCard,
  ComponentGrid,
  ComponentsCategory,
} from '@/components/component-widgets';
import { CopyPrompt } from '@/components/copy-prompt';
import { DocsImage } from '@/components/docs-image';
import { LocaleLink } from '@/components/locale-link';
import { RelatedComponents } from '@/components/related-components';

function Preview({ children }: { children: ReactNode }) {
  return (
    <div className="my-6 flex items-center justify-center rounded-lg border bg-background p-6">
      {children}
    </div>
  );
}

function ComponentPreviewWithLocale({
  locale,
  ...props
}: React.ComponentProps<typeof ComponentPreview>) {
  return <ComponentPreview locale={locale} {...props} />;
}

export function getMDXComponents(options?: {
  components?: MDXComponents;
  locale?: string;
}): MDXComponents {
  const { components, locale } = options ?? {};
  const PreviewWithLocale = (
    props: React.ComponentProps<typeof ComponentPreview>,
  ) => (
    <Suspense fallback={<ComponentPreviewFallback />}>
      <ComponentPreviewWithLocale locale={locale} {...props} />
    </Suspense>
  );

  return {
    ...defaultMdxComponents,
    ...TabsComponents,
    CollapsibleCode,
    ColorSection,
    ComponentCard,
    ComponentGrid,
    ComponentPreview: PreviewWithLocale,
    ComponentsCategory,
    CopyPrompt,
    DocsImage,
    Link: LocaleLink,
    Preview,
    RelatedComponents,
    ...components,
  };
}

export const useMDXComponents = getMDXComponents;
