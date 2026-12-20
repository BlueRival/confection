import type { Sample } from '../../../../spec-support/sample.ts';

const row = (label: string, value: string): string => `<cf-key-value-list-row label="${label}">${value}</cf-key-value-list-row>`;
const ROWS = [row('Owner', 'Records team'), row('Environment', 'Production'), row('Renewal date', 'March 1, 2027')].join('');

export const samples: readonly Sample[] = [
  { name: 'Default rows', tag: 'cf-key-value-list', html: ROWS },
  {
    name: 'Bordered, rows as a setting',
    tag: 'cf-key-value-list',
    settings: {
      variant: 'bordered',
      rows: [
        { label: 'Region', value: 'central-1' },
        { label: 'Instances', value: '2' },
      ],
    },
    html: '',
  },
  {
    name: 'Inline, with a link',
    tag: 'cf-key-value-list',
    settings: { variant: 'inline' },
    html: row('Owner', 'Records team') + row('Plan', '<a href="#plan">Migration plan</a>'),
  },
];
