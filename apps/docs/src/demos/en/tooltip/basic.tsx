'use client';

import { Button, Tooltip } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex items-center gap-3">
      <Tooltip delay={0}>
        <Button variant="secondary">Hover me</Button>
        <Tooltip.Content>
          <Tooltip.Arrow />
          <p>Helpful information</p>
        </Tooltip.Content>
      </Tooltip>
    </div>
  );
}
