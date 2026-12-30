import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Text with an icon',
    tag: 'cf-status',
    settings: { state: 'degraded', name: 'Cost reports', detail: 'Reports may take longer than usual.' },
    html: '',
  },
  { name: 'A dot, for a dense list', tag: 'cf-status', settings: { form: 'dot', state: 'operational', detail: 'No incidents in 30 days' }, html: '' },
  {
    name: 'A word and a tone of your own',
    tag: 'cf-status',
    settings: { name: 'Request 412', label: 'Waiting for approval', tone: 'warning' },
    html: '',
  },
];
