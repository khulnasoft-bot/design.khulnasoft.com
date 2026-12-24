'use client';

import { Chip } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Chip>Default</Chip>
      <Chip color="accent">Accent</Chip>
      <Chip color="success">Success</Chip>
      <Chip color="warning">Warning</Chip>
      <Chip color="danger">Danger</Chip>
    </div>
  );
}
