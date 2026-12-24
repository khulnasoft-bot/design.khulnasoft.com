'use client';

import { Badge } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex items-center gap-4">
      <Badge>Default</Badge>
      <Badge color="accent">Accent</Badge>
      <Badge color="success">Success</Badge>
      <Badge color="warning">Warning</Badge>
      <Badge color="danger">Danger</Badge>
    </div>
  );
}
