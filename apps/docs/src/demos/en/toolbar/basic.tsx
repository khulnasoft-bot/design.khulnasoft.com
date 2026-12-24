'use client';

import { ToggleButton, ToggleButtonGroup, Toolbar } from '@khulnasoft/react';

export function Basic() {
  return (
    <Toolbar aria-label="Text formatting">
      <ToggleButtonGroup aria-label="Text style" selectionMode="multiple">
        <ToggleButton>Bold</ToggleButton>
        <ToggleButton>Italic</ToggleButton>
        <ToggleButton>Underline</ToggleButton>
      </ToggleButtonGroup>
    </Toolbar>
  );
}
