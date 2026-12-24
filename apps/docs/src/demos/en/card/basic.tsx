'use client';

import { Button, Card, Link } from '@khulnasoft/react';

export function Basic() {
  return (
    <Card className="w-80">
      <Card.Header>
        <Card.Title>Project Phoenix</Card.Title>
        <Card.Description>
          Redesigning the dashboard experience
        </Card.Description>
      </Card.Header>
      <Card.Content>
        <p className="text-sm text-muted">
          Ship the new analytics overview with accessible charts and filters.
        </p>
      </Card.Content>
      <Card.Footer className="gap-2">
        <Button size="sm" variant="primary">
          View project
        </Button>
        <Link href="#">
          Learn more
          <Link.Icon />
        </Link>
      </Card.Footer>
    </Card>
  );
}
