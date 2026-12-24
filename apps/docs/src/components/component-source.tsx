import fs from 'node:fs/promises';
import path from 'node:path';

import { getDemo } from '@/demos';
import { cn } from '@/utils/cn';

import { CodeBlock } from './codeblock';

/** Raw source of a demo file (`DemoItem.file`), or `undefined` if it can't be read. */
export async function readDemoSource(
  file: string,
): Promise<string | undefined> {
  try {
    return await fs.readFile(
      path.join(process.cwd(), 'src', 'demos', file),
      'utf-8',
    );
  } catch {
    return undefined;
  }
}

export async function ComponentSource({
  className,
  language,
  locale,
  name,
  showCodeTitle = false,
  showLineNumbers = true,
  title,
}: React.ComponentProps<'div'> & {
  language?: string;
  locale?: string;
  name?: string;
  showCodeTitle?: boolean;
  showLineNumbers?: boolean;
  title?: string;
}) {
  if (!name) return null;

  const item = await getDemo(name, locale);
  const code = item?.file ? await readDemoSource(item.file) : undefined;

  if (!code) return null;

  const lang = language ?? title?.split('.').pop() ?? 'tsx';

  return (
    <div className={cn('relative', className)}>
      <CodeBlock
        code={code}
        lang={lang}
        showLineNumbers={showLineNumbers}
        title={showCodeTitle ? title : undefined}
      />
    </div>
  );
}
