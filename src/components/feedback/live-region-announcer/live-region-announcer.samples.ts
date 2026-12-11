import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Announcer on the page', tag: 'bx-live-region-announcer', html: '' },
  { name: 'Announcer beside content', tag: 'bx-live-region-announcer', html: '<p>Results are announced to screen readers.</p>' },
  { name: 'Announcer with a status line', tag: 'bx-live-region-announcer', html: '<p>Saved 3 changes.</p>' },
];
