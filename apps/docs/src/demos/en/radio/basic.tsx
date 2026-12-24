'use client';

import { Radio, RadioGroup } from '@khulnasoft/react';

export function Basic() {
  return (
    <RadioGroup
      aria-label="Billing period"
      defaultValue="monthly"
      name="billing"
    >
      <Radio value="monthly">
        <Radio.Content>
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>
          Monthly
        </Radio.Content>
      </Radio>
      <Radio value="yearly">
        <Radio.Content>
          <Radio.Control>
            <Radio.Indicator />
          </Radio.Control>
          Yearly
        </Radio.Content>
      </Radio>
    </RadioGroup>
  );
}
