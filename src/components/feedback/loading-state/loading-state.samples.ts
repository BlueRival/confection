import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Cards loading', tag: 'cf-loading-state', settings: { shape: 'cards', loading: true, label: 'Loading projects' }, html: '<p>Projects</p>' },
  { name: 'Table loading', tag: 'cf-loading-state', settings: { shape: 'table', loading: true, label: 'Loading findings' }, html: '<p>Findings</p>' },
  {
    name: 'Loaded content',
    tag: 'cf-loading-state',
    settings: { shape: 'detail', loading: false },
    html: '<p>Project storefront-prod has 14 workloads and 3 open findings.</p>',
  },
];
