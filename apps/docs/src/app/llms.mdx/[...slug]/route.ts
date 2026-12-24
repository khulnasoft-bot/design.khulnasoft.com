import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { i18n } from '@/lib/i18n';

/**
 * Serves the raw MDX source for a docs page.
 * Reached via the `/:lang/docs/:path*.mdx` rewrite in next.config.ts.
 */
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug?: string[] }> },
) {
  const { slug = [] } = await params;
  const [lang, ...rest] = slug;

  if (
    !lang ||
    !i18n.languages.includes(lang as (typeof i18n.languages)[number])
  ) {
    return new Response('Not found', { status: 404 });
  }

  // slug is `<lang>/<docs path...>`; map it back onto content/docs/<lang>/...
  const filePath = join(
    process.cwd(),
    'content/docs',
    lang,
    ...rest.map((segment) => segment.replace(/\.mdx$/, '')),
  );

  const candidates = [`${filePath}.mdx`, join(filePath, 'index.mdx')];

  for (const candidate of candidates) {
    try {
      const content = await readFile(
        /* turbopackIgnore: true */ candidate,
        'utf-8',
      );

      return new Response(content, {
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          'X-Robots-Tag': 'noindex, nofollow',
        },
      });
    } catch {
      // try next candidate
    }
  }

  return new Response('Not found', { status: 404 });
}
