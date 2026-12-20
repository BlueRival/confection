import type { Sample } from '../../../../spec-support/sample.ts';

const option = (value: string, text: string, settings = ''): string =>
  `<cf-segmented-control-option value="${value}"${settings}>${text}</cf-segmented-control-option>`;

export const samples: readonly Sample[] = [
  {
    name: 'Options as content, with icons',
    tag: 'cf-segmented-control',
    settings: { label: 'View', value: 'list' },
    html: [
      option('list', 'List', ' icon="document"'),
      option('board', 'Board', ' icon="chart"'),
      option('calendar', 'Calendar', ' icon="calendar"'),
    ].join(''),
  },
  {
    name: 'Options as a setting, full width',
    tag: 'cf-segmented-control',
    settings: {
      label: 'Environment',
      value: 'production',
      fullWidth: true,
      options: [
        { value: 'test', label: 'Test' },
        { value: 'staging', label: 'Staging' },
        { value: 'production', label: 'Production' },
      ],
    },
    html: '',
  },
  {
    name: 'Small, more than one choice, with an option that is not available',
    tag: 'cf-segmented-control',
    settings: { label: 'Show', multiple: true, values: ['open', 'closed'], size: 'sm' },
    html: [option('open', 'Open'), option('closed', 'Closed'), option('archived', 'Archived', ' disabled')].join(''),
  },
];
