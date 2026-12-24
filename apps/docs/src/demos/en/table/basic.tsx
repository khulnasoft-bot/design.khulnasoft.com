'use client';

import { Table } from '@khulnasoft/react';

const members = [
  { name: 'Ada Lovelace', role: 'Engineer', status: 'Active' },
  { name: 'Grace Hopper', role: 'Designer', status: 'Active' },
  { name: 'Alan Turing', role: 'Researcher', status: 'On leave' },
  { name: 'Edsger Dijkstra', role: 'Engineer', status: 'Active' },
];

export function Basic() {
  return (
    <div className="w-full max-w-xl">
      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Team members">
            <Table.Header>
              <Table.Column isRowHeader>Name</Table.Column>
              <Table.Column>Role</Table.Column>
              <Table.Column>Status</Table.Column>
            </Table.Header>
            <Table.Body>
              {members.map((member) => (
                <Table.Row key={member.name}>
                  <Table.Cell>{member.name}</Table.Cell>
                  <Table.Cell>{member.role}</Table.Cell>
                  <Table.Cell>{member.status}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
}
