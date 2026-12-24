import { CodeBlock } from './codeblock';

export function CollapsibleCode({
  className = '',
  code,
  lang = 'tsx',
  showLineNumbers = true,
  title = '',
}: {
  className?: string;
  code: string;
  collapsible?: boolean;
  lang?: string;
  showLineNumbers?: boolean;
  title?: string;
}) {
  return (
    <CodeBlock
      className={className}
      code={code}
      lang={lang}
      showLineNumbers={showLineNumbers}
      title={title || undefined}
    />
  );
}
