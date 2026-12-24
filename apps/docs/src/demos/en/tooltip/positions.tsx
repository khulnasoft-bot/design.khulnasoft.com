'use client';

import { Button, Tooltip } from '@khulnasoft/react';

export function Positions() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Tooltip delay={0}>
        <Button variant="secondary">Top</Button>
        <Tooltip.Content placement="top">
          <Tooltip.Arrow />
          <p>Tooltip on top</p>
        </Tooltip.Content>
      </Tooltip>
      <Tooltip delay={0}>
        <Button variant="secondary">Bottom</Button>
        <Tooltip.Content placement="bottom">
          <Tooltip.Arrow />
          <p>Tooltip on bottom</p>
        </Tooltip.Content>
      </Tooltip>
      <Tooltip delay={0}>
        <Button variant="secondary">Left</Button>
        <Tooltip.Content placement="left">
          <Tooltip.Arrow />
          <p>Tooltip on left</p>
        </Tooltip.Content>
      </Tooltip>
      <Tooltip delay={0}>
        <Button variant="secondary">Right</Button>
        <Tooltip.Content placement="right">
          <Tooltip.Arrow />
          <p>Tooltip on right</p>
        </Tooltip.Content>
      </Tooltip>
    </div>
  );
}
