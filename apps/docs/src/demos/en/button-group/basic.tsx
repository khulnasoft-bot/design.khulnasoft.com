'use client';

import { Button, ButtonGroup } from '@khulnasoft/react';

export function Basic() {
  return (
    <ButtonGroup>
      <Button>Day</Button>
      <Button>
        <ButtonGroup.Separator />
        Week
      </Button>
      <Button>
        <ButtonGroup.Separator />
        Month
      </Button>
    </ButtonGroup>
  );
}
