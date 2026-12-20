import type { Sample } from '../../../../spec-support/sample.ts';

const CHART =
  '<svg viewBox="0 0 120 60" width="240" height="120" role="img" aria-label="Three bars"><rect x="10" y="30" width="25" height="30" fill="#3366cc"/><rect x="45" y="15" width="25" height="45" fill="#3366cc"/><rect x="80" y="5" width="25" height="55" fill="#3366cc"/></svg>';

export const samples: readonly Sample[] = [
  {
    name: 'Label and source',
    tag: 'cf-figure-and-caption',
    settings: { label: 'Figure 1.', source: 'Source: billing export, October 2026.' },
    html: CHART + '<span slot="caption">Monthly spend grew each month.</span>',
  },
  {
    name: 'Label only',
    tag: 'cf-figure-and-caption',
    settings: { label: 'Figure 2.' },
    html: CHART + '<span slot="caption">Requests by region.</span>',
  },
  {
    name: 'Caption in the slot only',
    tag: 'cf-figure-and-caption',
    html: CHART + '<span slot="caption">Three bars, rising from left to right.</span>',
  },
];
