'use client';

import { ScrollShadow } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="w-full max-w-sm">
      <ScrollShadow className="max-h-[240px] p-4" tabIndex={0}>
        <div className="space-y-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <p key={index}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
              pulvinar risus non risus hendrerit venenatis. Pellentesque sit
              amet hendrerit risus, sed porttitor quam.
            </p>
          ))}
        </div>
      </ScrollShadow>
    </div>
  );
}
