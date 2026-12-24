import { defineI18n } from 'fumadocs-core/i18n';

export const i18n = defineI18n({
  defaultLanguage: 'en',
  hideLocale: 'never',
  languages: ['en', 'bn'],
  // content/docs/{locale}/react/...
  parser: 'dir',
});
