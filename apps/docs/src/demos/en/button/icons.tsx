'use client';

import { Button, IconPlus, IconSearch } from '@khulnasoft/react';

export function Icons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>
        <IconPlus />
        Add item
      </Button>
      <Button variant="secondary">
        <IconSearch />
        Search
      </Button>
      <Button variant="outline">
        Continue
        <IconSearch />
      </Button>
      <Button isIconOnly aria-label="Add item" variant="tertiary">
        <IconPlus />
      </Button>
    </div>
  );
}
