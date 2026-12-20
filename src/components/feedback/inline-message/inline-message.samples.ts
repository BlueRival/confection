import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Information', tag: 'cf-inline-message', settings: { variant: 'info' }, html: 'Costs update once a day at 02:00 UTC.' },
  {
    name: 'Success with an action',
    tag: 'cf-inline-message',
    settings: { variant: 'success', action: 'View the report', actionHref: '#report', live: 'status' },
    html: 'Budget saved for storefront-prod.',
  },
  {
    name: 'Error that is announced',
    tag: 'cf-inline-message',
    settings: { variant: 'error', action: 'Try again', actionHref: '#retry', live: 'alert' },
    html: 'The budget could not be saved.',
  },
];
