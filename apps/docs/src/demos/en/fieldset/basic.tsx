'use client';

import {
  Description,
  Fieldset,
  Input,
  Label,
  TextField,
} from '@khulnasoft/react';

export function Basic() {
  return (
    <Fieldset className="w-80">
      <Fieldset.Legend>Profile settings</Fieldset.Legend>
      <Description>Update your profile information.</Description>
      <Fieldset.Group>
        <TextField name="name">
          <Label>Name</Label>
          <Input placeholder="John Doe" />
        </TextField>
        <TextField name="email" type="email">
          <Label>Email</Label>
          <Input placeholder="john@example.com" />
        </TextField>
      </Fieldset.Group>
    </Fieldset>
  );
}
