'use client';

import { Label, TimeField } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-64 flex-col gap-2">
      <TimeField name="time">
        <Label>Time</Label>
        <TimeField.Group>
          <TimeField.Input>
            {(segment) => <TimeField.Segment segment={segment} />}
          </TimeField.Input>
        </TimeField.Group>
      </TimeField>
    </div>
  );
}
