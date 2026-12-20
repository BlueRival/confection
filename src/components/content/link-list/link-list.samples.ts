import type { Sample } from '../../../../spec-support/sample.ts';

const item = (text: string, href: string, extra = ''): string => `<cf-link-list-item href="${href}"${extra}>${text}</cf-link-list-item>`;

export const samples: readonly Sample[] = [
  {
    name: 'With descriptions',
    tag: 'cf-link-list',
    settings: { heading: 'Related pages' },
    html:
      item('Migration plan', '#plan', ' description="Every step and its owner"') +
      item('Budget alerts', '#budget', ' description="How alerts are sent"'),
  },
  {
    name: 'Compact, as a setting',
    tag: 'cf-link-list',
    settings: {
      heading: 'Quick links',
      compact: true,
      headingLevel: 3,
      links: [
        { text: 'Status', href: '#status' },
        { text: 'Billing', href: '#billing' },
      ],
    },
    html: '',
  },
  {
    name: 'With an external link',
    tag: 'cf-link-list',
    settings: { heading: 'Further reading' },
    html: item('Review agenda', '#agenda') + item('Provider documentation', '#provider', ' external description="Opens another site"'),
  },
];
