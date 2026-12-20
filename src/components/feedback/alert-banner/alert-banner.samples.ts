import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Information with a link',
    tag: 'cf-alert-banner',
    settings: { variant: 'info', heading: 'Scheduled maintenance Saturday, 6:00 to 9:00 a.m. UTC', dismissible: true },
    html: 'The request portal is unavailable during this time. Workloads that are already running are not affected.<a slot="actions" href="#notice">Read the maintenance notice</a>',
  },
  {
    name: 'Warning that is announced',
    tag: 'cf-alert-banner',
    settings: { variant: 'warning', heading: 'Certificate expires in 14 days', live: true },
    html: 'The TLS certificate for storefront-prod expires on November 13. Renew it before then to avoid an outage.<a slot="actions" href="#renew">Renew certificate</a>',
  },
  {
    name: 'Error without actions',
    tag: 'cf-alert-banner',
    settings: { variant: 'error', heading: 'Billing is detached from 3 projects' },
    html: 'Workloads in these projects cannot start new resources until a billing account is linked again.',
  },
];
