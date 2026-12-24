'use client';

import {
  Description,
  FieldError,
  Input,
  Label,
  TextField,
} from '@khulnasoft/react';

export function States() {
  return (
    <div className="flex w-72 flex-col gap-4">
      <TextField name="username">
        <Label>Username</Label>
        <Input placeholder="johndoe" />
      </TextField>
      <TextField name="email">
        <Label>Email</Label>
        <Input placeholder="you@example.com" type="email" />
        <Description>We'll never share this with anyone else.</Description>
      </TextField>
      <TextField isInvalid isRequired name="password" type="password">
        <Label>Password</Label>
        <Input />
        <FieldError>Password must be longer than 8 characters</FieldError>
      </TextField>
    </div>
  );
}
