'use client';

import { TextArea } from '@khulnasoft/react';

export function Basic() {
  return (
    <TextArea
      aria-label="Description"
      className="w-80"
      placeholder="Describe your product"
    />
  );
}
