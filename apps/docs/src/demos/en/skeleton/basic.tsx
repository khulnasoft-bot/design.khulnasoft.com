'use client';

import { Skeleton } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-72 flex-col gap-3">
      <Skeleton className="h-24 rounded-xl" />
      <Skeleton className="h-3 w-3/5 rounded-lg" />
      <Skeleton className="h-3 w-4/5 rounded-lg" />
      <Skeleton className="h-3 w-2/5 rounded-lg" />
    </div>
  );
}
