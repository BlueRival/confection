import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Closed',
    tag: 'cf-disclosure',
    settings: { summary: 'What does a project include?' },
    html: 'Each project comes with a billing link, a service account for automation, the default network, and read-only access for your team.',
  },
  {
    name: 'Open and boxed',
    tag: 'cf-disclosure',
    settings: { summary: 'How long does a request take?', open: true, boxed: true },
    html: 'Most requests finish in 3 business days after the approver signs off.',
  },
  {
    name: 'Open, in a group of one at a time',
    tag: 'cf-disclosure',
    settings: { summary: 'Who pays for the project?', open: true, name: 'billing-questions' },
    html: 'The tenant pays through its existing cost center. Enter the cost center on the request form.',
  },
];
