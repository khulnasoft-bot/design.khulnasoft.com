'use client';

import { Label, SearchField } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-80 flex-col gap-2">
      <SearchField name="search">
        <Label>Search</Label>
        <SearchField.Group>
          <SearchField.SearchIcon />
          <SearchField.Input placeholder="Search..." />
          <SearchField.ClearButton />
        </SearchField.Group>
      </SearchField>
    </div>
  );
}
