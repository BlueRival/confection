import type { Sample } from '../../../../spec-support/sample.ts';

const LINKS = [
  { label: 'View your requests', href: '#requests' },
  { label: 'Request another project', href: '#new' },
  { label: 'Read the landing zone guide', href: '#guide' },
];
const steps = (items: readonly string[]): string =>
  `<cf-ordered-list variant="spaced">${items.map((s) => `<li>${s}</li>`).join('')}</cf-ordered-list>`;

export const samples: readonly Sample[] = [
  {
    name: 'Reference number and email',
    tag: 'cf-confirmation-page',
    settings: { heading: 'Request submitted', reference: 'REQ-2026-04817', email: 'dana.ortiz@example.test', links: LINKS },
    html: steps([
      'The platform support team reviews your request within 2 business days. A reviewer may email you with questions.',
      'The security officer approves the production environment.',
      'The team creates the project and adds your group. This takes up to 3 business days after approval.',
      'You receive an email with the project ID.',
    ]),
  },
  {
    name: 'No reference number',
    tag: 'cf-confirmation-page',
    settings: { heading: 'Contact details updated', nextHeading: 'What changes now', links: [{ label: 'Back to the project', href: '#project' }] },
    html: steps([
      'The new technical contact receives approval notices from October 31, 2026.',
      'The previous contact receives one last email that lists the change.',
    ]),
  },
  {
    name: 'Custom reference label, heading level 2',
    tag: 'cf-confirmation-page',
    settings: {
      heading: 'Request received',
      headingLevel: 2,
      reference: 'REQ-2026-04818',
      referenceLabel: 'Access request',
      email: 'dana.ortiz@example.test',
      links: LINKS.slice(0, 2),
    },
    html: steps(['A person on the support team reviews your request within 2 business days.', 'The team emails you the decision.']),
  },
];
