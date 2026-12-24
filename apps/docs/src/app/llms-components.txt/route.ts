import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { source } from '@/lib/source';

export const revalidate = 3600;

const COMPONENT_PAGE = /\/docs\/react\/components\//;

/** Raw MDX of every component page — the canonical component reference. */
export async function GET() {
  const pages = source
    .getPages('en')
    .filter((page) => COMPONENT_PAGE.test(page.url));
  const sections: string[] = ['# KhulnaSoft UI — component reference', ''];

  for (const page of pages) {
    try {
      const raw = await readFile(
        /* turbopackIgnore: true */
        join(process.cwd(), 'content/docs', page.path),
        'utf-8',
      );
      const body = raw.replace(/^---\n[\s\S]*?\n---\n?/, '');

      sections.push(`# ${page.data.title}`, '', body.trim(), '');
    } catch {
      // Skip unreadable pages.
    }
  }

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
