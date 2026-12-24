'use client';

import { Pagination } from '@khulnasoft/react';

export function Basic() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Pagination aria-label="Pagination">
        <Pagination.Content>
          <Pagination.Item>
            <Pagination.Previous>
              <Pagination.PreviousIcon />
              <span>Previous</span>
            </Pagination.Previous>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link isActive>1</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link>2</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Link>3</Pagination.Link>
          </Pagination.Item>
          <Pagination.Item>
            <Pagination.Next>
              <span>Next</span>
              <Pagination.NextIcon />
            </Pagination.Next>
          </Pagination.Item>
        </Pagination.Content>
      </Pagination>
    </div>
  );
}
