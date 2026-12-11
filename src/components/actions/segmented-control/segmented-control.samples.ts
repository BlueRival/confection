import type { Sample } from '../../../../spec-support/sample.ts';

const option = (value: string, text: string, settings = ''): string => `<bx-segmented-control-option value="${value}"${settings}>${text}</bx-segmented-control-option>`;

export const samples: readonly Sample[] = [
  { name: 'Options as content, with icons', tag: 'bx-segmented-control', settings: { label: 'View', value: 'list' }, html: [option('list', 'List', ' icon="document"'), option('board', 'Board', ' icon="chart"'), option('calendar', 'Calendar', ' icon="calendar"')].join('') },
  {
    name: 'Options as a setting, full width',
    tag: 'bx-segmented-control',
    settings: { label: 'Environment', value: 'production', fullWidth: true, options: [{ value: 'test', label: 'Test' }, { value: 'staging', label: 'Staging' }, { value: 'production', label: 'Production' }] },
    html: '',
  },
  { name: 'Small, with an option that is not available', tag: 'bx-segmented-control', settings: { label: 'Period', value: 'week', size: 'sm' }, html: [option('day', 'Day'), option('week', 'Week'), option('month', 'Month', ' disabled')].join('') },
];
