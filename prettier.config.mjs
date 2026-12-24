import path from 'path';

import preset from '@khulnasoft/style-guide/prettier';

/** @type {import("prettier").Config} */
const config = {
  ...preset,
  overrides: [
    {
      files: './packages/styles/utilities/motions.css',
      options: {
        printWidth: 50,
      },
    },
  ],
  plugins: ['prettier-plugin-packagejson', 'prettier-plugin-tailwindcss'],
  tailwindAttributes: ['className', 'classNames'],
  tailwindFunctions: ['tv', 'clsx', 'cn'],
  tailwindStylesheet: path.resolve(
    import.meta.dirname,
    './packages/styles/index.css',
  ),
};

export default config;
