'use client';

import { Breadcrumbs, BreadcrumbsItem } from '@khulnasoft/react';

export function Basic() {
  return (
    <Breadcrumbs>
      <BreadcrumbsItem href="#">Home</BreadcrumbsItem>
      <BreadcrumbsItem href="#">Projects</BreadcrumbsItem>
      <BreadcrumbsItem>Current page</BreadcrumbsItem>
    </Breadcrumbs>
  );
}
