'use client';

import { Alert, Button } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert status="success">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Changes saved</Alert.Title>
          <Alert.Description>
            Your settings were updated successfully.
          </Alert.Description>
        </Alert.Content>
      </Alert>
      <Alert status="warning">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Almost out of storage</Alert.Title>
          <Alert.Description>
            You have used 90% of your available space.
          </Alert.Description>
          <Button className="mt-2" size="sm" variant="secondary">
            Upgrade plan
          </Button>
        </Alert.Content>
      </Alert>
      <Alert status="danger">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>Payment failed</Alert.Title>
          <Alert.Description>
            Please update your payment method to continue.
          </Alert.Description>
        </Alert.Content>
      </Alert>
    </div>
  );
}
