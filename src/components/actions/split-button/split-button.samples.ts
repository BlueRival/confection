import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ITEMS: SampleValue = [
  { label: 'Save as draft', value: 'draft', icon: 'document' },
  { label: 'Save and request review', value: 'review', icon: 'person' },
  { label: 'Schedule for later', value: 'schedule', icon: 'calendar', disabled: true },
  { label: 'Discard changes', value: 'discard', icon: 'trash', warning: true, divider: true },
];

export const samples: readonly Sample[] = [
  { name: 'Primary action with more actions', tag: 'cf-split-button', settings: { items: ITEMS }, html: 'Save request' },
  {
    name: 'Secondary, large, with an icon',
    tag: 'cf-split-button',
    settings: { items: ITEMS, variant: 'secondary', size: 'lg', iconStart: 'download', menuLabel: 'More ways to save' },
    html: 'Save',
  },
  { name: 'Open', tag: 'cf-split-button', settings: { items: ITEMS, open: true, size: 'sm' }, html: 'Save request' },
];
