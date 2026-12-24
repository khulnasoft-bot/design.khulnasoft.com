import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { siteConfig } from '@/config/site';
import { source } from '@/lib/source';

export const revalidate = 3600;

/** Concatenated Markdown of every English docs page. */
export async function GET() {
  const pages = source.getPages('en');
  const sections: string[] = [
    `# ${siteConfig.name} — full documentation`,
    '',
    siteConfig.description,
    '',
  ];

  for (const page of pages) {
    try {
      const raw = await readFile(
        /* turbopackIgnore: true */
        join(process.cwd(), 'content/docs', page.path),
        'utf-8',
      );
      const body = raw.replace(/^---\n[\s\S]*?\n---\n?/, '');

      sections.push(`---`, ``, `# ${page.data.title}`, '', body.trim(), '');
    } catch {
      // Skip unreadable pages.
    }
  }

  return new Response(sections.join('\n'), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
