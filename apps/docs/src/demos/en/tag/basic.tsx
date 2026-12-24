'use client';

import { Tag } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex items-center gap-2">
      <Tag>Design</Tag>
      <Tag>Engineering</Tag>
      <Tag>
        Marketing
        <Tag.RemoveButton aria-label="Remove Marketing" />
      </Tag>
    </div>
  );
}
