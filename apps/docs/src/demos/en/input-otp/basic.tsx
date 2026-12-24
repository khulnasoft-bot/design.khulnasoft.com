'use client';

import { InputOTP, Label } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-80 flex-col gap-2">
      <Label htmlFor="otp-basic">Verify account</Label>
      <InputOTP id="otp-basic" maxLength={6}>
        <InputOTP.Group>
          <InputOTP.Slot index={0} />
          <InputOTP.Slot index={1} />
          <InputOTP.Slot index={2} />
        </InputOTP.Group>
        <InputOTP.Separator />
        <InputOTP.Group>
          <InputOTP.Slot index={3} />
          <InputOTP.Slot index={4} />
          <InputOTP.Slot index={5} />
        </InputOTP.Group>
      </InputOTP>
    </div>
  );
}
