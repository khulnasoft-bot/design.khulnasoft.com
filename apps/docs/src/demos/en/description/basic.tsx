'use client';

import { Description } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-72 flex-col gap-1">
      <label className="text-sm font-medium" htmlFor="email">
        Email
      </label>
      <input
        className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        id="email"
        placeholder="you@example.com"
        type="email"
      />
      <Description>We'll never share this with anyone else.</Description>
    </div>
  );
}
