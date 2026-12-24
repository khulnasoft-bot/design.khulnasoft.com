#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';

import { getLocalStylesDir, normalizeSlug, parseArgs } from './_local_docs.mjs';

const { positional, options } = parseArgs(process.argv.slice(2));
const theme = normalizeSlug(positional[0] ?? options.theme ?? 'default');

if (options.help) {
  console.log('Usage: node get_theme.mjs [theme] [--output <path>] [--json]');
  process.exit(0);
}

const stylesDir = getLocalStylesDir();
if (!stylesDir) {
  console.error('Could not find a local @khulnasoft/styles package.');
  process.exit(1);
}

const themeDir = path.join(stylesDir, 'themes', theme);
const candidates = [
  path.join(themeDir, 'index.css'),
  path.join(themeDir, 'theme.css'),
  path.join(themeDir, 'variables.css'),
];
const files = candidates.filter((candidate) => fs.existsSync(candidate));

if (files.length === 0) {
  console.error(`No local theme found for "${theme}".`);
  process.exit(1);
}

const themeText = files
  .map(
    (file) =>
      `/* ${path.relative(stylesDir, file)} */\n${fs.readFileSync(file, 'utf8')}`,
  )
  .join('\n\n');

if (options.output) {
  fs.mkdirSync(path.dirname(path.resolve(options.output)), { recursive: true });
  fs.writeFileSync(path.resolve(options.output), themeText);
  console.log(path.resolve(options.output));
} else if (options.json) {
  console.log(
    JSON.stringify(
      {
        theme,
        files,
        css: themeText,
      },
      null,
      2,
    ),
  );
} else {
  process.stdout.write(themeText);
  if (!themeText.endsWith('\n')) process.stdout.write('\n');
}
