import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Confirmation',
    tag: 'cf-success-callout',
    settings: { heading: 'Request received' },
    html: 'The records team received your request on October 30, 2026. A confirmation was sent to your email address.',
  },
  {
    name: 'With an action',
    tag: 'cf-success-callout',
    settings: { heading: 'Project created' },
    html: 'Project storefront-prod is ready. The read-only group has access.<a slot="actions" href="#project">Open project</a>',
  },
  { name: 'Without a title', tag: 'cf-success-callout', html: 'Your changes were saved.' },
];
