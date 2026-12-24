'use client';

import { Label, ProgressBar } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-72 flex-col gap-4">
      <ProgressBar value={60}>
        <Label>Uploading files</Label>
        <ProgressBar.Output />
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>
      <ProgressBar value={30}>
        <Label>Processing</Label>
        <ProgressBar.Output />
        <ProgressBar.Track>
          <ProgressBar.Fill />
        </ProgressBar.Track>
      </ProgressBar>
    </div>
  );
}
