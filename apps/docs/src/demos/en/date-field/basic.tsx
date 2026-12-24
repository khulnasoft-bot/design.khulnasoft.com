'use client';

import { DateField, Label } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-64 flex-col gap-2">
      <DateField name="date">
        <Label>Date</Label>
        <DateField.Group>
          <DateField.Input>
            {(segment) => <DateField.Segment segment={segment} />}
          </DateField.Input>
        </DateField.Group>
      </DateField>
    </div>
  );
}
