import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Primary action', tag: 'cf-button', settings: { variant: 'primary' }, html: 'Submit request' },
  {
    name: 'Secondary action with an icon',
    tag: 'cf-button',
    settings: { variant: 'secondary', iconStart: 'download', size: 'lg' },
    html: 'Export CSV',
  },
  {
    name: 'Only an icon, on, with a count',
    tag: 'cf-button',
    settings: {
      show: 'icon',
      variant: 'tertiary',
      iconStart: 'bell',
      label: 'Watch the project',
      size: 'sm',
      toggle: true,
      pressed: true,
      badge: '3',
      badgeLabel: '3 changes',
    },
    html: '',
  },
];
