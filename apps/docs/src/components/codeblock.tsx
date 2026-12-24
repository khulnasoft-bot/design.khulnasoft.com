import { highlight } from 'fumadocs-core/highlight';
import {
  CodeBlock as BaseCodeBlock,
  Pre,
} from 'fumadocs-ui/components/codeblock';

import { docsShikiOptions } from '@/lib/shiki-themes';

export async function highlightCode(code: string, lang: string) {
  const trimmed = code.trim();

  if (!trimmed) {
    return (
      <BaseCodeBlock>
        <Pre>
          <code />
        </Pre>
      </BaseCodeBlock>
    );
  }

  try {
    const rendered = await highlight(trimmed, {
      ...docsShikiOptions,
      components: {
        pre: (props: React.ComponentProps<typeof Pre>) => <Pre {...props} />,
      },
      lang: lang || 'text',
    });

    return rendered;
  } catch {
    return (
      <BaseCodeBlock>
        <Pre>
          <code>{trimmed}</code>
        </Pre>
      </BaseCodeBlock>
    );
  }
}

export async function CodeBlock({
  children,
  className,
  code,
  lang,
  showLineNumbers,
  title,
}: {
  children?: React.ReactNode;
  className?: string;
  code?: string;
  lang?: string;
  showLineNumbers?: boolean;
  title?: string;
}) {
  const content =
    children ?? (code ? await highlightCode(code, lang ?? 'tsx') : null);

  return (
    <BaseCodeBlock
      className={className}
      data-line-numbers={showLineNumbers || undefined}
      title={title}
    >
      {content}
    </BaseCodeBlock>
  );
}
