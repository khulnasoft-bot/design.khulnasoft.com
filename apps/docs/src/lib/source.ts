import type { InferMetaType, InferPageType } from 'fumadocs-core/source';

import { loader } from 'fumadocs-core/source';

import { docs } from '@/.source';

import { i18n } from '@/lib/i18n';

export const source = loader({
  baseUrl: '/docs',
  i18n,
  source: docs.toFumadocsSource(),
});

export type Page = InferPageType<typeof source>;
export type Meta = InferMetaType<typeof source>;
