import type { Sample } from '../../../../spec-support/sample.ts';

const item = (heading: string, body: string, open = false): string =>
  `<cf-accordion-item heading="${heading}"${open ? ' open' : ''}><p>${body}</p></cf-accordion-item>`;

const FAQ = [
  item(
    'Who can request a project?',
    'Any employee of a tenant can start a request. The request needs an approver from the tenant, usually the chief technology officer or a delegate.',
    true,
  ),
  item(
    'What does a project include?',
    'Each project comes with a billing link, a service account for automation, the default network, and read-only access for your team.',
  ),
  item('How long does a request take?', 'Most requests finish in 3 business days after the approver signs off.'),
  item('Who pays for the project?', 'The tenant pays through its existing cost center. Enter the cost center on the request form.'),
].join('');

export const samples: readonly Sample[] = [
  { name: 'Questions with the first open', tag: 'cf-accordion', settings: { headingLevel: 3 }, html: FAQ },
  {
    name: 'One section open at a time, with a button for all',
    tag: 'cf-accordion',
    settings: { headingLevel: 2, single: true, showAll: true },
    html: FAQ,
  },
  {
    name: 'Short list of settings, all open',
    tag: 'cf-accordion',
    settings: { headingLevel: 4, showAll: true },
    html: [
      item('Region', 'The project runs in the region you choose when you request it.', true),
      item('Network', 'The default network has one subnet for each region.', true),
    ].join(''),
  },
];
