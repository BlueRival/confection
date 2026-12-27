import type { Sample } from '../../../../spec-support/sample.ts';

const button = (settings: string, text: string): string => `<cf-button ${settings}>${text}</cf-button>`;

export const samples: readonly Sample[] = [
  {
    name: 'Attached actions on one report',
    tag: 'cf-button-group',
    settings: { label: 'Share the October cost report' },
    html: [
      button('variant="secondary" icon-start="download"', 'Download'),
      button('variant="secondary" icon-start="copy"', 'Copy link'),
      button('variant="secondary" icon-start="mail"', 'Email report'),
    ].join(''),
  },
  {
    name: 'One choice: the view of a list',
    tag: 'cf-button-group',
    settings: { label: 'View', selection: 'single', value: 'list' },
    html: [
      button('value="list" icon-start="document"', 'List'),
      button('value="board" icon-start="chart"', 'Board'),
      button('value="calendar" icon-start="calendar"', 'Calendar'),
    ].join(''),
  },
  {
    name: 'Any number of choices, one of them not available',
    tag: 'cf-button-group',
    settings: { label: 'Show', selection: 'multiple', values: ['open', 'closed'], fullWidth: true },
    html: [button('value="open"', 'Open'), button('value="closed"', 'Closed'), button('value="archived" disabled', 'Archived')].join(''),
  },
];
