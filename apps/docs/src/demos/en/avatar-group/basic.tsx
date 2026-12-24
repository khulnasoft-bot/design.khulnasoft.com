'use client';

import { Avatar, AvatarGroup } from '@khulnasoft/react';

export function Basic() {
  return (
    <AvatarGroup>
      <Avatar color="accent">
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar>
      <Avatar color="success">
        <Avatar.Fallback>AB</Avatar.Fallback>
      </Avatar>
      <Avatar color="warning">
        <Avatar.Fallback>KR</Avatar.Fallback>
      </Avatar>
      <Avatar color="danger">
        <Avatar.Fallback>MS</Avatar.Fallback>
      </Avatar>
      <AvatarGroup.Count>+5</AvatarGroup.Count>
    </AvatarGroup>
  );
}
