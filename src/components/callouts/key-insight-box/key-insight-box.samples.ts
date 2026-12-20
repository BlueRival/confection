import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Figure with source',
    tag: 'cf-key-insight-box',
    settings: {
      label: 'Key finding',
      figure: '40%',
      heading: 'Batch processing finishes 40 percent faster on the new pipeline than on the old cluster.',
      source: 'Source: Monitoring report, October 2026',
    },
    html: 'The storefront-prod batch ran in under 4 hours in October, down from more than 6 hours in September.',
  },
  {
    name: 'Strong on the brand surface',
    tag: 'cf-key-insight-box',
    settings: {
      strong: true,
      label: 'Key finding',
      figure: '19 of 19',
      heading: 'Every onboarded team met the logging baseline in October.',
      source: 'Source: Security review, October 31, 2026',
    },
    html: 'The March audit found 6 teams below the baseline. The remaining gaps closed in September.',
  },
  {
    name: 'Sentence only',
    tag: 'cf-key-insight-box',
    settings: { heading: 'All 19 onboarded teams now use the same logging and access baseline.' },
    html: '',
  },
];
