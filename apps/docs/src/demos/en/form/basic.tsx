'use client';

import { Button, Form, Input, Label, TextField } from '@khulnasoft/react';

export function Basic() {
  return (
    <Form
      className="flex w-80 flex-col gap-3"
      onSubmit={(e) => {
        e.preventDefault();
      }}
    >
      <TextField name="name">
        <Label>Name</Label>
        <Input placeholder="Your name" />
      </TextField>
      <TextField name="email" type="email">
        <Label>Email</Label>
        <Input placeholder="you@example.com" />
      </TextField>
      <Button type="submit">Submit</Button>
    </Form>
  );
}
