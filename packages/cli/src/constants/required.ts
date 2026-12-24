export const KHULNASOFTUI_CLI = '@khulnasoft/design-cli';
export const TAILWINDCSS = 'tailwindcss';

export const KHULNASOFT_UI = '@khulnasoft/react';
export const KHULNASOFTUI_STYLES = '@khulnasoft/styles';
export const KHULNASOFTUI_PACKAGES = [
  KHULNASOFT_UI,
  KHULNASOFTUI_STYLES,
] as const;
/** Human-readable package list, so command copy stays in sync with KHULNASOFTUI_PACKAGES */
export const KHULNASOFTUI_PACKAGES_LABEL = KHULNASOFTUI_PACKAGES.join(' and ');
export const DOCS_INSTALLED =
  'https://khulnasoft.com/docs/react/getting-started/quick-start';
