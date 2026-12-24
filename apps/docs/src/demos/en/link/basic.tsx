'use client';

import { Link } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex items-center gap-4">
      <Link href="https://khulnasoft.com">KhulnaSoft</Link>
      <Link isDisabled href="#">
        Disabled link
      </Link>
    </div>
  );
}
