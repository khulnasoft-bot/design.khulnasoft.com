'use client';

import { Button, Toast, toast } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Toast.Provider placement="bottom" />
      <Button
        variant="secondary"
        onPress={() => {
          toast.success('Changes saved', {
            description: 'Your settings were updated successfully.',
          });
        }}
      >
        Show toast
      </Button>
    </div>
  );
}
