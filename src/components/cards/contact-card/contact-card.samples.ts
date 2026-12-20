import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Every way to reach the team',
    tag: 'cf-contact-card',
    settings: {
      eyebrow: 'Support',
      heading: 'Platform help desk',
      avatar: true,
      email: 'help-desk@example.test',
      phone: '555-0100',
      hours: 'Monday to Friday, 8:00 a.m. to 5:00 p.m.',
    },
    html: '',
  },
  {
    name: 'Email only, subtle',
    tag: 'cf-contact-card',
    settings: { variant: 'subtle', heading: 'Billing questions', email: 'billing@example.test' },
    html: '',
  },
  {
    name: 'Accent, with a larger heading',
    tag: 'cf-contact-card',
    settings: {
      variant: 'accent',
      eyebrow: 'On call',
      heading: 'Security response team',
      headingLevel: 2,
      phone: '555-0142',
      hours: 'Every day, at any hour',
    },
    html: '',
  },
];
