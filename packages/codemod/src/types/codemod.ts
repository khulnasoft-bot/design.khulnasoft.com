export const codemods = [
  'import-khulnasoftui',
  'package-json-package-name',
  'khulnasoftui-provider',
  'tailwindcss-khulnasoftui',
  'css-variables',
  'npmrc',
] as const;

export type Codemods = (typeof codemods)[number];
