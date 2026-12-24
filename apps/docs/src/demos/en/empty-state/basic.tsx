'use client';

import { Button, EmptyState } from '@khulnasoft/react';

export function Basic() {
  return (
    <EmptyState className="w-80 rounded-xl border p-8 text-center">
      <p className="mb-1 font-semibold">No projects yet</p>
      <p className="mb-4 text-sm text-muted">
        Create your first project to get started.
      </p>
      <Button size="sm" variant="primary">
        New project
      </Button>
    </EmptyState>
  );
}
