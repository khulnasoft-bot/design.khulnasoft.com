'use client';

import { Badge } from '@khulnasoft/react';

export function Variants() {
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex items-center gap-4">
        <Badge variant="primary">Primary</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="soft">Soft</Badge>
      </div>
      <div className="flex items-center gap-4">
        <Badge color="accent" variant="primary">
          Accent
        </Badge>
        <Badge color="success" variant="secondary">
          Success
        </Badge>
        <Badge color="danger" variant="soft">
          Danger
        </Badge>
      </div>
    </div>
  );
}
