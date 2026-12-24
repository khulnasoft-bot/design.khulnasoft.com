#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';

import { getLocalStylesDir, normalizeSlug, parseArgs } from './_local_docs.mjs';

const { positional, options } = parseArgs(process.argv.slice(2));
const component = normalizeSlug(
  positional[0] ?? options.component ?? options.name,
);

if (!component || options.help) {
  console.log(
    'Usage: node get_styles.mjs <component> [--output <path>] [--json]',
  );
  process.exit(component ? 0 : 1);
}

const stylesDir = getLocalStylesDir();
if (!stylesDir) {
  console.error('Could not find a local @khulnasoft/styles package.');
  process.exit(1);
}

const candidates = [
  path.join(stylesDir, 'components', `${component}.css`),
  path.join(stylesDir, 'src/components', component, 'index.css'),
];
const file = candidates.find((candidate) => fs.existsSync(candidate));

if (!file) {
  console.error(`No local styles found for component "${component}".`);
  process.exit(1);
}

const css = fs.readFileSync(file, 'utf8');

if (options.output) {
  fs.mkdirSync(path.dirname(path.resolve(options.output)), { recursive: true });
  fs.writeFileSync(path.resolve(options.output), css);
  console.log(path.resolve(options.output));
} else if (options.json) {
  console.log(JSON.stringify({ component, file, css }, null, 2));
} else {
  process.stdout.write(css);
  if (!css.endsWith('\n')) process.stdout.write('\n');
}
