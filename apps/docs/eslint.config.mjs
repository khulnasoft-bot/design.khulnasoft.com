import baseReactConfig from '@khulnasoft/standard/eslint/next.mjs';
import { defineConfig } from 'eslint/config';

const config = defineConfig([
  ...baseReactConfig,
  {
    // Pin the project path so `@/*` alias resolution is cwd-independent
    // (lint-staged runs eslint from the repo root).
    settings: {
      'import/resolver': {
        node: true,
        typescript: {
          project: new URL('./tsconfig.json', import.meta.url).pathname,
        },
      },
    },
  },
  {
    rules: {
      // Conflicts with the root prettier config (bracketSpacing defaults to
      // true); prettier/prettier already owns curly spacing.
      'object-curly-spacing': 'off',
    },
  },
  {
    ignores: ['.next/**', '.source/**', 'next-env.d.ts'],
  },
]);

export default config;
