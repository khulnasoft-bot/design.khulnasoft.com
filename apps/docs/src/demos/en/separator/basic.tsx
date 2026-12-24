'use client';

import { Separator } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="w-72">
      <p className="text-sm">Section above</p>
      <Separator className="my-4" />
      <p className="text-sm">Section below</p>
    </div>
  );
}
