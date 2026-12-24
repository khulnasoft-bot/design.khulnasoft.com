#!/usr/bin/env node

/**
 * Generates `content/docs/{en,bn}/react/components/**` MDX pages from the
 * component list in `packages/react/src/components`.
 *
 * The per-component metadata (title, description, category, usage snippet)
 * lives in `component-meta.mjs` next to this script. Re-run after adding or
 * renaming components:
 *
 *   node scripts/generate-component-pages.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { categories, componentMeta } from './component-meta.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const appDir = path.resolve(__dirname, '..');
const componentsSrc = path.resolve(
  appDir,
  '../../packages/react/src/components',
);
const locales = ['en', 'bn'];

/** Compound sub-part names exported by each component's `Object.assign`. */
function compoundParts(name) {
  const file = path.join(componentsSrc, name, 'index.ts');

  if (!fs.existsSync(file)) return [];

  const src = fs.readFileSync(file, 'utf8');
  const match = src.match(/Object\.assign\(\w+,\s*\{([\s\S]*?)\}\)/);

  if (!match) return [];

  return [...match[1].matchAll(/(\w+):/g)].map((m) => m[1]);
}

function kebabToTitle(slug) {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function pageBody(meta, slug) {
  const lines = [];
  const demoName = `${slug}-basic`;
  const hasDemo = fs.existsSync(
    path.join(appDir, 'src/demos/en', slug, 'basic.tsx'),
  );

  if (hasDemo) {
    lines.push(`<ComponentPreview name="${demoName}" />`, '');
  }

  lines.push('## Usage', '');

  if (meta.usage) {
    lines.push('```tsx', meta.usage.trim(), '```', '');
  } else {
    lines.push(
      `\`\`\`tsx`,
      `import { ${meta.component} } from '@khulnasoft/react'`,
      '```',
      '',
    );
  }

  const parts = compoundParts(slug);

  if (parts.length > 1) {
    lines.push('## Anatomy', '');
    lines.push(
      `\`${meta.component}\` is a compound component. Its parts:`,
      '',
      parts.map((part) => `- \`${meta.component}.${part}\``).join('\n'),
      '',
    );
  }

  lines.push(
    '## Source',
    '',
    `- [Component source](https://github.com/khulnasoft/design.khulnasoft.com/tree/main/packages/react/src/components/${slug})`,
    `- [Stories](https://github.com/khulnasoft/design.khulnasoft.com/tree/main/packages/react/src/components/${slug}/${slug}.stories.tsx)`,
    '',
    `<RelatedComponents component="${slug}" />`,
    '',
  );

  return lines.join('\n');
}

function frontmatter(meta, slug) {
  return [
    '---',
    `title: ${meta.title ?? kebabToTitle(slug)}`,
    `description: ${meta.description}`,
    '---',
    '',
    '',
  ].join('\n');
}

function writeFile(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

const componentDirs = fs
  .readdirSync(componentsSrc)
  .filter(
    (d) =>
      fs.statSync(path.join(componentsSrc, d)).isDirectory() && d !== 'rac',
  )
  .filter((d) => fs.existsSync(path.join(componentsSrc, d, 'index.ts')));

const missing = componentDirs.filter((d) => !componentMeta[d]);

if (missing.length > 0) {
  console.warn('Components missing metadata (skipped):', missing.join(', '));
}

for (const slug of componentDirs) {
  const meta = componentMeta[slug];

  if (!meta) continue;

  const category = meta.category ?? 'data-display';
  const categoryDir = categories[category];
  const body = frontmatter(meta, slug) + pageBody(meta, slug);

  for (const locale of locales) {
    const file = path.join(
      appDir,
      'content/docs',
      locale,
      'react/components',
      categoryDir,
      `${slug}.mdx`,
    );

    writeFile(file, body);
  }
}

// meta.json + landing page per locale.
for (const locale of locales) {
  const componentsRoot = path.join(
    appDir,
    'content/docs',
    locale,
    'react/components',
  );

  writeFile(
    path.join(componentsRoot, 'meta.json'),
    JSON.stringify(
      {
        pages: Object.values(categories),
        title: 'Components',
      },
      null,
      2,
    ) + '\n',
  );

  for (const [key, dir] of Object.entries(categories)) {
    const dirPath = path.join(componentsRoot, dir);
    const slugs = componentDirs.filter(
      (slug) => (componentMeta[slug]?.category ?? 'data-display') === key,
    );

    writeFile(
      path.join(dirPath, 'meta.json'),
      JSON.stringify(
        {
          pages: slugs,
          title: key,
        },
        null,
        2,
      ) + '\n',
    );
  }

  // Components landing page: one card per category.
  const categoryCards = Object.entries(categories)
    .map(([key, dir]) => {
      const count = componentDirs.filter(
        (slug) => (componentMeta[slug]?.category ?? 'data-display') === key,
      ).length;

      return `  <ComponentCard name="${key}" description="${count} components" href="./${dir}" />`;
    })
    .join('\n');

  writeFile(
    path.join(componentsRoot, 'index.mdx'),
    `---\ntitle: Components\ndescription: All KhulnaSoft UI React components.\n---\n\n<ComponentGrid>\n${categoryCards}\n</ComponentGrid>\n`,
  );
}

// Component catalog consumed by <RelatedComponents />.
const catalogEntries = componentDirs
  .filter((slug) => componentMeta[slug])
  .map((slug) => {
    const meta = componentMeta[slug];
    const category = meta.category ?? 'data-display';
    const dir = categories[category];
    const title = meta.title ?? kebabToTitle(slug);

    return `  ${JSON.stringify(slug)}: {\n    category: ${JSON.stringify(category)},\n    description: ${JSON.stringify(meta.description)},\n    href: ${JSON.stringify(`/docs/react/components/${dir}/${slug}`)},\n    slug: ${JSON.stringify(slug)},\n    title: ${JSON.stringify(title)},\n  },`;
  })
  .join('\n');

writeFile(
  path.join(appDir, 'src/lib/components-catalog.ts'),
  `// GENERATED by scripts/generate-component-pages.mjs — do not edit by hand.\n\nexport interface CatalogEntry {\n  category: string;\n  description: string;\n  href: string;\n  slug: string;\n  title: string;\n}\n\nexport const componentsCatalog: Record<string, CatalogEntry> = {\n${catalogEntries}\n};\n`,
);

console.log(
  `Generated pages for ${componentDirs.filter((d) => componentMeta[d]).length} components × ${locales.length} locales.`,
);
