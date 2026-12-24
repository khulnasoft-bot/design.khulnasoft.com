import baseReactConfig from '@khulnasoft/standard/eslint/react.mjs';
import { defineConfig } from 'eslint/config';

const config = defineConfig([
  ...baseReactConfig,
  {
    rules: {
      // Conflicts with Prettier's brace spacing for named imports/exports.
      'object-curly-spacing': 'off',
    },
  },
  {
    ignores: ['dist/**', 'dist'],
  },
]);

export default config;
