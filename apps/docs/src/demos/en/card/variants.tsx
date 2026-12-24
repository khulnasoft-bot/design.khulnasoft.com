'use client';

import { Button, Card } from '@khulnasoft/react';

export function Variants() {
  return (
    <div className="flex flex-wrap items-start justify-center gap-4">
      <Card className="w-64" variant="default">
        <Card.Header>
          <Card.Title>Default</Card.Title>
          <Card.Description>The default card variant</Card.Description>
        </Card.Header>
        <Card.Content>
          <p className="text-sm text-muted">
            Used for most content surfaces in the app.
          </p>
        </Card.Content>
        <Card.Footer>
          <Button size="sm" variant="primary">
            Action
          </Button>
        </Card.Footer>
      </Card>
      <Card className="w-64" variant="secondary">
        <Card.Header>
          <Card.Title>Secondary</Card.Title>
          <Card.Description>For supporting content</Card.Description>
        </Card.Header>
        <Card.Content>
          <p className="text-sm text-muted">
            A softer surface for secondary information.
          </p>
        </Card.Content>
        <Card.Footer>
          <Button size="sm" variant="secondary">
            Action
          </Button>
        </Card.Footer>
      </Card>
      <Card className="w-64" variant="tertiary">
        <Card.Header>
          <Card.Title>Tertiary</Card.Title>
          <Card.Description>For nested surfaces</Card.Description>
        </Card.Header>
        <Card.Content>
          <p className="text-sm text-muted">
            Used inside other containers and panels.
          </p>
        </Card.Content>
        <Card.Footer>
          <Button size="sm" variant="tertiary">
            Action
          </Button>
        </Card.Footer>
      </Card>
      <Card className="w-64" variant="transparent">
        <Card.Header>
          <Card.Title>Transparent</Card.Title>
          <Card.Description>No background</Card.Description>
        </Card.Header>
        <Card.Content>
          <p className="text-sm text-muted">
            Blends into the surrounding surface.
          </p>
        </Card.Content>
        <Card.Footer>
          <Button size="sm" variant="ghost">
            Action
          </Button>
        </Card.Footer>
      </Card>
    </div>
  );
}
