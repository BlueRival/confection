import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Primary action', tag: 'cf-button', settings: { variant: 'primary' }, html: 'Submit request' },
  {
    name: 'Secondary action with an icon',
    tag: 'cf-button',
    settings: { variant: 'secondary', iconStart: 'download', size: 'lg' },
    html: 'Export CSV',
  },
  { name: 'Warning action that is running', tag: 'cf-button', settings: { variant: 'warning', loading: true, size: 'sm' }, html: 'Delete project' },
];
