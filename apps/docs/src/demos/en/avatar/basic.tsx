'use client';

import { Avatar } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex items-center gap-3">
      <Avatar color="accent" size="sm">
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
      <Avatar color="success" size="md">
        <Avatar.Fallback>AB</Avatar.Fallback>
      </Avatar>
      <Avatar color="warning" size="lg">
        <Avatar.Fallback>KR</Avatar.Fallback>
      </Avatar>
    </div>
  );
}
