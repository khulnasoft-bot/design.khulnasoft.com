'use client';

import { Button, Popover } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex items-center gap-3">
      <Popover>
        <Button variant="secondary">Open popover</Button>
        <Popover.Content>
          <Popover.Dialog>
            <Popover.Arrow />
            <Popover.Heading>Notifications</Popover.Heading>
            <p className="text-sm text-muted">
              You have 3 unread messages in your inbox.
            </p>
          </Popover.Dialog>
        </Popover.Content>
      </Popover>
    </div>
  );
}
