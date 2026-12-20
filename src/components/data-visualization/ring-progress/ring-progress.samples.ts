import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Backups tested, medium',
    tag: 'cf-ring-progress',
    settings: { value: 41, max: 50, label: 'Systems with a tested backup', caption: '41 of 50 systems', size: 'md', color: 1 },
    html: '',
  },
  {
    name: 'Servers patched, large',
    tag: 'cf-ring-progress',
    settings: { value: 1180, max: 1342, label: 'Servers patched', caption: '1,180 of 1,342 servers', size: 'lg', color: 2 },
    html: '',
  },
  {
    name: 'Not started, small',
    tag: 'cf-ring-progress',
    settings: { value: 0, max: 12, label: 'Not started', caption: '0 of 12 projects', size: 'sm', color: 3 },
    html: '',
  },
];
