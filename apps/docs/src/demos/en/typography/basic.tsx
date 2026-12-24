'use client';

import { Typography } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex max-w-2xl flex-col gap-4">
      <Typography.Heading level={3}>Typography</Typography.Heading>
      <Typography.Paragraph>
        Typography components provide consistent text styling across the design
        system. Install the package with{' '}
        <Typography.Code>pnpm add @khulnasoft/react</Typography.Code> and start
        building.
      </Typography.Paragraph>
      <Typography.Paragraph size="sm">
        Paragraphs support multiple sizes and alignments to fit any layout.
      </Typography.Paragraph>
    </div>
  );
}
