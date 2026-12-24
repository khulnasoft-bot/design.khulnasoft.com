'use client';

import { Tag, TagGroup } from '@khulnasoft/react';

export function Basic() {
  return (
    <TagGroup aria-label="Tags" selectionMode="single">
      <TagGroup.List>
        <Tag>News</Tag>
        <Tag>Travel</Tag>
        <Tag>Gaming</Tag>
        <Tag>Shopping</Tag>
      </TagGroup.List>
    </TagGroup>
  );
}
