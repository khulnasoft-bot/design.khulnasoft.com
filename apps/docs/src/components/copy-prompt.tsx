'use client';

import * as React from 'react';

import { cn } from '@/utils/cn';

/** Copies a prompt (e.g. an AI setup prompt) to the clipboard. */
export function CopyPrompt({
  className,
  prompt,
}: {
  className?: string;
  prompt: string;
}) {
  const [copied, setCopied] = React.useState(false);

  return (
    <button
      type="button"
      className={cn(
        'inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-muted',
        className,
      )}
      onClick={async () => {
        await navigator.clipboard.writeText(prompt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
    >
      {copied ? 'Copied' : 'Copy prompt'}
    </button>
  );
}
