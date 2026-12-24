'use client';

import { Disclosure } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="w-full max-w-md">
      <Disclosure>
        <Disclosure.Trigger className="flex w-full items-center justify-between rounded-md border border-gray-300 px-4 py-2 text-start hover:bg-gray-50">
          <span>View product details</span>
          <Disclosure.Indicator />
        </Disclosure.Trigger>
        <Disclosure.Content>
          <Disclosure.Body className="pt-2 text-sm">
            <p>
              This disclosure reveals additional content when expanded. It works
              well for FAQs, product details, and other collapsible sections.
            </p>
          </Disclosure.Body>
        </Disclosure.Content>
      </Disclosure>
    </div>
  );
}
