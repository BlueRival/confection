import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Light theme selected', tag: 'cf-theme-toggle', settings: { value: 'light', storageKey: 'sample-theme-light' }, html: '' },
  {
    name: 'System theme with a custom label',
    tag: 'cf-theme-toggle',
    settings: { value: 'system', label: 'Color theme', storageKey: 'sample-theme-system' },
    html: '',
  },
  {
    name: 'Compact with dark selected',
    tag: 'cf-theme-toggle',
    settings: { value: 'dark', compact: true, storageKey: 'sample-theme-dark' },
    html: '',
  },
];
