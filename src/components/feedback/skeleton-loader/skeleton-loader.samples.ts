import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Text layout loading',
    tag: 'cf-skeleton-loader',
    settings: { loading: true, preset: 'text', label: 'Loading summary' },
    html: '<p>Summary text.</p>',
  },
  {
    name: 'Table rows loading',
    tag: 'cf-skeleton-loader',
    settings: { loading: true, preset: 'table-rows', label: 'Loading rows' },
    html: '<p>Rows.</p>',
  },
  {
    name: 'Own shapes loading',
    tag: 'cf-skeleton-loader',
    settings: { loading: true, label: 'Loading profile' },
    html: '<div slot="skeleton" style="width:4rem;height:4rem;border-radius:50%;background:#d0d5dd"></div><p>Profile.</p>',
  },
];
