import type { DemoItem } from '@/demos';

export const demos: Record<string, DemoItem> = {
  'alert-basic': {
    file: 'en/alert/basic.tsx',
    loader: () => import('./alert/basic').then((m) => m.Basic),
  },
  'avatar-basic': {
    file: 'en/avatar/basic.tsx',
    loader: () => import('./avatar/basic').then((m) => m.Basic),
  },
  'badge-basic': {
    file: 'en/badge/basic.tsx',
    loader: () => import('./badge/basic').then((m) => m.Basic),
  },
  'breadcrumbs-basic': {
    file: 'en/breadcrumbs/basic.tsx',
    loader: () => import('./breadcrumbs/basic').then((m) => m.Basic),
  },
  'button-basic': {
    file: 'en/button/basic.tsx',
    loader: () => import('./button/basic').then((m) => m.Basic),
  },
  'button-group-basic': {
    file: 'en/button-group/basic.tsx',
    loader: () => import('./button-group/basic').then((m) => m.Basic),
  },
  'card-basic': {
    file: 'en/card/basic.tsx',
    loader: () => import('./card/basic').then((m) => m.Basic),
  },
  'checkbox-basic': {
    file: 'en/checkbox/basic.tsx',
    loader: () => import('./checkbox/basic').then((m) => m.Basic),
  },
  'chip-basic': {
    file: 'en/chip/basic.tsx',
    loader: () => import('./chip/basic').then((m) => m.Basic),
  },
  'close-button-basic': {
    file: 'en/close-button/basic.tsx',
    loader: () => import('./close-button/basic').then((m) => m.Basic),
  },
  'empty-state-basic': {
    file: 'en/empty-state/basic.tsx',
    loader: () => import('./empty-state/basic').then((m) => m.Basic),
  },
  'input-basic': {
    file: 'en/input/basic.tsx',
    loader: () => import('./input/basic').then((m) => m.Basic),
  },
  'kbd-basic': {
    file: 'en/kbd/basic.tsx',
    loader: () => import('./kbd/basic').then((m) => m.Basic),
  },
  'link-basic': {
    file: 'en/link/basic.tsx',
    loader: () => import('./link/basic').then((m) => m.Basic),
  },
  'meter-basic': {
    file: 'en/meter/basic.tsx',
    loader: () => import('./meter/basic').then((m) => m.Basic),
  },
  'progress-bar-basic': {
    file: 'en/progress-bar/basic.tsx',
    loader: () => import('./progress-bar/basic').then((m) => m.Basic),
  },
  'separator-basic': {
    file: 'en/separator/basic.tsx',
    loader: () => import('./separator/basic').then((m) => m.Basic),
  },
  'skeleton-basic': {
    file: 'en/skeleton/basic.tsx',
    loader: () => import('./skeleton/basic').then((m) => m.Basic),
  },
  'spinner-basic': {
    file: 'en/spinner/basic.tsx',
    loader: () => import('./spinner/basic').then((m) => m.Basic),
  },
  'switch-basic': {
    file: 'en/switch/basic.tsx',
    loader: () => import('./switch/basic').then((m) => m.Basic),
  },
  'tag-basic': {
    file: 'en/tag/basic.tsx',
    loader: () => import('./tag/basic').then((m) => m.Basic),
  },
  'textarea-basic': {
    file: 'en/textarea/basic.tsx',
    loader: () => import('./textarea/basic').then((m) => m.Basic),
  },
  'tooltip-basic': {
    file: 'en/tooltip/basic.tsx',
    loader: () => import('./tooltip/basic').then((m) => m.Basic),
  },
};
