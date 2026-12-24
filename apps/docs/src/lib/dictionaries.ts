export const dictionaries = {
  bn: {
    'toc.on-this-page': 'এই পৃষ্ঠায়',
  },
  en: {
    'toc.on-this-page': 'On this page',
  },
} as const;

export type Dictionary = Record<string, string>;
export type Locale = keyof typeof dictionaries;

export function hasLocale(locale: string): locale is Locale {
  return locale in dictionaries;
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
