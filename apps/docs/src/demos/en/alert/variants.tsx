'use client';

import { Alert } from '@khulnasoft/react';

export function Variants() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert status="accent">
        <Alert.Indicator />
        <Alert.Content>
          <Alert.Title>New feature available</Alert.Title>
          <Alert.Description>
            Try the updated dashboard analytics today.
          </Alert.Description>
        </Alert.Content>
      </Alert>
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
