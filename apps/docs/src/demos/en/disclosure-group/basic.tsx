'use client';

import { Disclosure, DisclosureGroup } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="w-full max-w-md">
      <DisclosureGroup className="flex flex-col gap-2">
        <Disclosure id="shipping">
          <Disclosure.Trigger className="flex w-full items-center justify-between rounded-md border border-gray-300 px-4 py-2 text-start hover:bg-gray-50">
            <span>Shipping information</span>
            <Disclosure.Indicator />
          </Disclosure.Trigger>
          <Disclosure.Content>
            <Disclosure.Body className="pt-2 text-sm">
              Orders ship within 2–3 business days. Tracking details are sent by
              email once your package leaves our warehouse.
            </Disclosure.Body>
          </Disclosure.Content>
        </Disclosure>
        <Disclosure id="returns">
          <Disclosure.Trigger className="flex w-full items-center justify-between rounded-md border border-gray-300 px-4 py-2 text-start hover:bg-gray-50">
            <span>Return policy</span>
            <Disclosure.Indicator />
          </Disclosure.Trigger>
          <Disclosure.Content>
            <Disclosure.Body className="pt-2 text-sm">
              You can return most items within 30 days of delivery for a full
              refund.
            </Disclosure.Body>
          </Disclosure.Content>
        </Disclosure>
      </DisclosureGroup>
    </div>
  );
}
