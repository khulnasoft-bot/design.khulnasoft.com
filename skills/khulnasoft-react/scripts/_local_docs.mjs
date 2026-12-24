#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptsDir = path.dirname(fileURLToPath(import.meta.url));

export function findRepoRoot(startDir = process.cwd()) {
  let current = path.resolve(startDir);

  while (true) {
    if (
      fs.existsSync(path.join(current, 'pnpm-workspace.yaml')) &&
      fs.existsSync(path.join(current, 'packages'))
    ) {
      return current;
    }

    const parent = path.dirname(current);
    if (parent === current) return null;
    current = parent;
  }
}

export function getRepoRoot() {
  return findRepoRoot() ?? findRepoRoot(scriptsDir);
}

export function getLocalReactDocsDir() {
  const root = getRepoRoot();
  if (!root) return null;

  const candidates = [
    path.join(root, 'packages/react/docs'),
    path.join(root, 'node_modules/@khulnasoft/react/docs'),
  ];

  return candidates.find((candidate) => fs.existsSync(candidate)) ?? null;
}

export function getLocalStylesDir() {
  const root = getRepoRoot();
  if (!root) return null;

  const candidates = [
    path.join(root, 'packages/styles'),
    path.join(root, 'node_modules/@khulnasoft/styles'),
  ];

  return candidates.find((candidate) => fs.existsSync(candidate)) ?? null;
}

export function parseArgs(argv) {
  const positional = [];
  const options = {};

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];

    if (!argument.startsWith('--')) {
      positional.push(argument);
      continue;
    }

    const [name, inlineValue] = argument.slice(2).split('=', 2);
    if (inlineValue !== undefined) {
      options[name] = inlineValue;
    } else if (argv[index + 1] && !argv[index + 1].startsWith('--')) {
      options[name] = argv[index + 1];
      index += 1;
    } else {
      options[name] = true;
    }
  }

  return { positional, options };
}

export function normalizeSlug(value) {
  return String(value)
    .trim()
    .replace(/\\/g, '/')
    .replace(/^\/+|\/+$/g, '')
    .replace(/\.css$/, '')
    .replace(/\.mdx?$/, '')
    .toLowerCase();
}
