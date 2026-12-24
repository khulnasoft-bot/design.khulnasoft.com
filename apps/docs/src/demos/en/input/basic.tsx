'use client';

import { Input } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-72 flex-col gap-2">
      <Input aria-label="Name" placeholder="Your name" />
      <Input aria-label="Email" placeholder="you@example.com" type="email" />
    </div>
  );
}
