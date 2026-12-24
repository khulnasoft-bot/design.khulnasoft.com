'use client';

import { ColorSwatch } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <ColorSwatch aria-label="Blue" color="#3B82F6" />
      <ColorSwatch aria-label="Red" color="#EF4444" />
      <ColorSwatch aria-label="Green" color="#10B981" />
      <ColorSwatch aria-label="Amber" color="#F59E0B" />
      <ColorSwatch aria-label="Purple" color="#8B5CF6" shape="square" />
    </div>
  );
}
