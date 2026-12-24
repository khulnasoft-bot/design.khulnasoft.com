'use client';

import { InputGroup, Label, TextField } from '@khulnasoft/react';

export function Basic() {
  return (
    <TextField className="w-80" name="price">
      <Label>Set a price</Label>
      <InputGroup>
        <InputGroup.Prefix>$</InputGroup.Prefix>
        <InputGroup.Input type="number" />
        <InputGroup.Suffix>USD</InputGroup.Suffix>
      </InputGroup>
    </TextField>
  );
}
