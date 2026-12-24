'use client';

import { Switch, SwitchGroup } from '@khulnasoft/react';

export function Basic() {
  return (
    <SwitchGroup>
      <Switch name="notifications">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Enable notifications
        </Switch.Content>
      </Switch>
      <Switch defaultSelected name="newsletter">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Subscribe to newsletter
        </Switch.Content>
      </Switch>
      <Switch name="marketing">
        <Switch.Content>
          <Switch.Control>
            <Switch.Thumb />
          </Switch.Control>
          Receive marketing updates
        </Switch.Content>
      </Switch>
    </SwitchGroup>
  );
}
