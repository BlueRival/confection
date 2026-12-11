import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Open below the button', tag: 'bx-tooltip', settings: { text: 'Exports the 214 findings that match the current filters', open: true }, html: '<bx-button variant="secondary" icon-start="download">Export CSV</bx-button>' },
  { name: 'Open above, on an icon button', tag: 'bx-tooltip', settings: { text: 'Watch this project', placement: 'top', open: true }, html: '<bx-icon-button icon="bell" label="Watch the project"></bx-icon-button>' },
  { name: 'Closed, shown on hover', tag: 'bx-tooltip', settings: { text: 'Opens the billing report', delay: 200 }, html: '<bx-button variant="tertiary">Billing</bx-button>' },
];
