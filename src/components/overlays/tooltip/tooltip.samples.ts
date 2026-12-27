import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Open below the button',
    tag: 'cf-tooltip',
    settings: { text: 'Exports the 214 findings that match the current filters', open: true },
    html: '<cf-button variant="secondary" icon-start="download">Export CSV</cf-button>',
  },
  {
    name: 'Open above, on a button with only an icon',
    tag: 'cf-tooltip',
    settings: { text: 'Watch this project', placement: 'top', open: true },
    html: '<cf-button show="icon" variant="secondary" icon-start="bell" label="Watch the project" no-tooltip></cf-button>',
  },
  {
    name: 'Closed, shown on hover',
    tag: 'cf-tooltip',
    settings: { text: 'Opens the billing report', delay: 200 },
    html: '<cf-button variant="tertiary">Billing</cf-button>',
  },
];
