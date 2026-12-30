import type { Sample } from '../../../../spec-support/sample.ts';

const row = (label: string, value: string): string => `<cf-key-value-list-row label="${label}">${value}</cf-key-value-list-row>`;
const CONTACT = `<cf-key-value-list>${row('Name', 'Dana Whitfield')}${row('Email', '<a href="mailto:dana.whitfield@example.com">dana.whitfield@example.com</a>')}</cf-key-value-list>`;
const ROWS = [row('Owner', 'Records team'), row('Contact', CONTACT), row('Environment', 'Production'), row('Renewal date', 'March 1, 2027')].join('');

export const samples: readonly Sample[] = [
  { name: 'Default rows, one with a list inside its value', tag: 'cf-key-value-list', html: ROWS },
  {
    name: 'Bordered, rows as a setting, with lists inside lists',
    tag: 'cf-key-value-list',
    settings: {
      variant: 'bordered',
      rows: [
        { label: 'Region', value: 'central-1' },
        { label: 'Instances', value: '2' },
        {
          label: 'Backups',
          rows: [
            { label: 'Schedule', value: 'Every night at 02:00 UTC' },
            {
              label: 'Kept for',
              rows: [
                { label: 'Daily copies', value: '30 days' },
                { label: 'Monthly copies', value: '1 year' },
              ],
            },
          ],
        },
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
