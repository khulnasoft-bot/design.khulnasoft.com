'use client';

import { Button, Label, Menu, Popover } from '@khulnasoft/react';

export function Basic() {
  return (
    <Popover>
      <Button variant="secondary">Open menu</Button>
      <Popover.Content>
        <Menu aria-label="Actions">
          <Menu.Item id="new-file" textValue="New file">
            <Label>New file</Label>
          </Menu.Item>
          <Menu.Item id="copy-link" textValue="Copy link">
            <Label>Copy link</Label>
          </Menu.Item>
          <Menu.Item id="rename" textValue="Rename">
            <Label>Rename</Label>
          </Menu.Item>
          <Menu.Item id="delete" textValue="Delete" variant="danger">
            <Label>Delete</Label>
          </Menu.Item>
        </Menu>
      </Popover.Content>
    </Popover>
  );
}
