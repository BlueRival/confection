import type { Example } from '../../spec-support/sample.ts';

const row = (label: string, value: string): string => `
    <cf-key-value-list-row label="${label}">${value}</cf-key-value-list-row>`;

const ROWS = `
  <cf-key-value-list skeleton-rows="3">${row('Owner', 'Records team')}${row('Monthly spend', '$12,480')}${row('Renewal date', 'March 1, 2027')}
  </cf-key-value-list>`;

export const example: Example = {
  title: 'Summary card',
  group: 'Cards',
  description:
    'The few facts about one record that a person compares with the records beside it. It is a `card` with a `key-value-list`. With an address the whole card opens the record, and with `skeleton="cascade"` the card and its list hold their place while the facts load.',
  samples: [
    {
      name: 'The whole card opens the record',
      html: `<cf-card eyebrow="Project" heading="records-storefront-prod" href="#project" cue="View the project">${ROWS}
</cf-card>`,
    },
    {
      name: 'While the facts load',
      html: `<cf-card eyebrow="Project" heading="records-storefront-prod" skeleton="cascade">${ROWS}
</cf-card>`,
    },
  ],
};
