import { siteConfig } from '@/config/site';
import { source } from '@/lib/source';

export const revalidate = 3600;

function pageLines(lang: string) {
  return source
    .getPages(lang)
    .map(
      (page) =>
        `- [${page.data.title}](${siteConfig.siteUrl}${page.url}): ${page.data.description ?? ''}`,
    )
    .join('\n');
}

export function GET() {
  const body = [
    `# ${siteConfig.name}`,
    '',
    `> ${siteConfig.description}`,
    '',
    '## Docs',
    '',
    pageLines('en'),
    '',
    '## Bengali',
    '',
    pageLines('bn'),
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
