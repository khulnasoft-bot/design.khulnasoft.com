import { defineConfig } from 'tsup';

export default defineConfig((options) => ({
  banner: { js: '#!/usr/bin/env node' },
  clean: true,
  dts: false,
  entry: ['src/index.ts'],
  format: ['esm'],
  minify: !options.watch,
  outDir: 'dist',
  sourcemap: true,
  splitting: false,
  target: 'esnext',
  treeshake: true,
  tsconfig: 'tsconfig.json',
}));
