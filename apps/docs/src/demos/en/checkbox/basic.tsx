'use client';

import { Checkbox } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox name="terms">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          Accept terms and conditions
        </Checkbox.Content>
      </Checkbox>
      <Checkbox defaultSelected name="updates">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          Send me product updates
        </Checkbox.Content>
      </Checkbox>
      <Checkbox isDisabled name="disabled">
        <Checkbox.Content>
          <Checkbox.Control>
            <Checkbox.Indicator />
          </Checkbox.Control>
          Unavailable option
        </Checkbox.Content>
      </Checkbox>
    </div>
  );
}
