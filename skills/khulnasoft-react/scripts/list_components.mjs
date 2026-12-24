#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';

import {
  getLocalReactDocsDir,
  getLocalStylesDir,
  parseArgs,
} from './_local_docs.mjs';

function readComponentNames(directory) {
  if (!directory || !fs.existsSync(directory)) return [];

  return fs
    .readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() || entry.name.endsWith('.css'))
    .map((entry) => entry.name.replace(/\.css$/, ''))
    .filter((name) => name !== 'index')
    .sort();
}

const { options } = parseArgs(process.argv.slice(2));

if (options.help) {
  console.log('Usage: node list_components.mjs [--json]');
  process.exit(0);
}

const reactDir = getLocalReactDocsDir();
const stylesDir = getLocalStylesDir();
const names = new Set();

const reactComponentsDir = stylesDir
  ? path.join(stylesDir, 'components')
  : path.join(process.cwd(), 'packages/styles/components');

for (const name of readComponentNames(reactComponentsDir)) names.add(name);

if (reactDir) {
  for (const name of readComponentNames(path.join(reactDir, 'components')))
    names.add(name);
}

const components = [...names].sort();

if (components.length === 0) {
  console.error('No local KhulnaSoft React components found.');
  process.exit(1);
}

if (options.json) {
  console.log(JSON.stringify(components, null, 2));
} else {
  console.log(components.join('\n'));
}
