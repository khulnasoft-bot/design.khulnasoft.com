import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig } from 'vitest/config';

// pnpm injects NODE_PATH (incl. the workspace .pnpm store) into script
// processes. Node's createRequire honors it, which makes filesystem-based
// package lookups in tests resolve workspace packages instead of fixtures.
delete process.env.NODE_PATH;

const root = dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      { find: '@helpers', replacement: join(root, 'src/helpers') },
      { find: 'src', replacement: join(root, 'src') },
      { find: 'test', replacement: join(root, 'test') },
      { find: '@', replacement: join(root, 'src') },
    ],
  },
  test: {
    include: ['test/**/*.spec.ts'],
    environment: 'node',
  },
});
