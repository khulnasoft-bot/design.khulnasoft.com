'use client';

import { Spinner } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex items-center gap-6">
      <Spinner aria-label="Loading" size="sm" />
      <Spinner aria-label="Loading" size="md" />
      <Spinner aria-label="Loading" size="lg" />
      <Spinner aria-label="Loading" color="accent" />
    </div>
  );
}
