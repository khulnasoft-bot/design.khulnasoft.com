import type { ComponentType } from 'react';

import { demos as bnDemos } from './bn';
import { demos as enDemos } from './en';

export type Lang = 'en' | 'bn';

export const DEFAULT_LANG: Lang = 'en';

export interface DemoItem {
  loader: () => Promise<ComponentType<Record<string, unknown>>>;
  /**
   * Source file path relative to `src/demos`, used by `ComponentSource` to
   * load the raw code from disk. Always lang-prefixed, e.g. `en/button/basic.tsx`.
   */
  file: string;
}

const registries: Record<Lang, Record<string, DemoItem>> = {
  bn: bnDemos,
  en: enDemos,
};

function isLang(value: string | undefined): value is Lang {
  return value === 'en' || value === 'bn';
}

function resolveLang(lang?: string): Lang {
  return isLang(lang) ? lang : DEFAULT_LANG;
}

/**
 * Look up a demo by registry key. If a translation does not exist for the
 * requested `lang`, falls back to the {@link DEFAULT_LANG} registry so demos
 * can be translated incrementally without breaking pages.
 */
export function getDemo(name: string, lang?: string): DemoItem | undefined {
  const resolved = resolveLang(lang);

  return registries[resolved]?.[name] ?? registries[DEFAULT_LANG][name];
}

/** Number of unique components covered by demos in `lang`. */
export function getComponentCount(lang?: string): number {
  const resolved = resolveLang(lang);
  const uniqueComponents = new Set(
    Object.values(registries[resolved]).map(
      (demo) => demo.file.match(/^[^/]+\/([^/]+)\//)?.[1],
    ),
  );

  return uniqueComponents.size;
}

/** Total number of demo examples registered for `lang`. */
export function getExampleCount(lang?: string): number {
  const resolved = resolveLang(lang);

  return Object.keys(registries[resolved]).length;
}
