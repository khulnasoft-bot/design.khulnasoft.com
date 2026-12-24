'use client';

import { ToggleButton } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ToggleButton>Like</ToggleButton>
      <ToggleButton defaultSelected>Favorite</ToggleButton>
    </div>
  );
}
