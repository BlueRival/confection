import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ROWS: SampleValue = [
  { label: 'Owner', value: 'Records team' },
  { label: 'Environment', value: 'Production' },
  { label: 'Monthly spend', value: '$12,480' },
  { label: 'Renewal date', value: 'March 1, 2027' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Rows and a link',
    tag: 'cf-summary-card',
    settings: { eyebrow: 'Project', heading: 'records-storefront-prod', rows: ROWS, href: '#project', linkText: 'View the project' },
    html: '',
  },
  {
    name: 'Subtle, two rows',
    tag: 'cf-summary-card',
    settings: {
      variant: 'subtle',
      heading: 'Billing account',
      headingLevel: 2,
      rows: [
        { label: 'Account', value: '01F867-99257B-001217' },
        { label: 'Status', value: 'Open' },
      ],
    },
    html: '',
  },
  // The flag of a skeleton is an attribute that a page puts on the element, not a setting, so this sample is written as markup.
  {
    name: 'While the rows load',
    html: '<cf-summary-card skeleton variant="elevated" heading="Project summary" skeleton-rows="3"></cf-summary-card>',
  },
];
