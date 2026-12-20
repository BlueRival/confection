import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Deadline',
    tag: 'cf-warning-callout',
    settings: { heading: 'Submit by November 30, 2026' },
    html: 'Requests received after this date are charged a late fee. Submit yours in the portal before 11:59 p.m. UTC.',
  },
  {
    name: 'Expiring certificate with action',
    tag: 'cf-warning-callout',
    settings: { heading: 'Certificate expires in 14 days' },
    html: 'The certificate for the storefront expires on November 13, 2026. Renew it before then to avoid an outage.<a slot="actions" href="#renew">Renew certificate</a>',
  },
  { name: 'Without a title', tag: 'cf-warning-callout', html: 'Deleting a project cannot be undone after 30 days.' },
];
