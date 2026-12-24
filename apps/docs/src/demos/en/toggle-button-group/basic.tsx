'use client';

import { ToggleButton, ToggleButtonGroup } from '@khulnasoft/react';

export function Basic() {
  return (
    <ToggleButtonGroup aria-label="Text alignment" selectionMode="single">
      <ToggleButton>Left</ToggleButton>
      <ToggleButton>Center</ToggleButton>
      <ToggleButton>Right</ToggleButton>
    </ToggleButtonGroup>
  );
}
