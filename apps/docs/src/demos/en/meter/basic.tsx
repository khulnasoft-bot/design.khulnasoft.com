'use client';

import { Label, Meter } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-72 flex-col gap-4">
      <Meter value={60}>
        <Label>Storage used</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
      <Meter value={30}>
        <Label>Bandwidth</Label>
        <Meter.Output />
        <Meter.Track>
          <Meter.Fill />
        </Meter.Track>
      </Meter>
    </div>
  );
}
