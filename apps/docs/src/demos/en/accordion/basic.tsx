'use client';

import { Accordion } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex w-80 flex-col">
      <Accordion>
        <Accordion.Item>
          <Accordion.Heading>
            <Accordion.Trigger>
              What is KhulnaSoft UI?
              <Accordion.Indicator />
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body>
              A React component library built on React Aria and Tailwind CSS.
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
        <Accordion.Item>
          <Accordion.Heading>
            <Accordion.Trigger>
              Is it free to use?
              <Accordion.Indicator />
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body>
              Yes, KhulnaSoft UI is open source and free for personal and
              commercial projects.
            </Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </div>
  );
}
