import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'New project', value: 'new-project', icon: 'plus' },
  { label: 'Import', value: 'import', icon: 'upload' },
  { label: 'Settings', value: 'settings', icon: 'settings', divider: true },
  { label: 'Remove', value: 'remove', icon: 'trash', warning: true },
];

export const samples: readonly Sample[] = [
  { name: 'Default menu button, open', tag: 'cf-menu-button', settings: { items, open: true }, html: '' },
  {
    name: 'Primary button with another icon, open',
    tag: 'cf-menu-button',
    settings: { label: 'Account', variant: 'primary', leadingIcon: 'person', open: true, items: items.slice(0, 3) },
    html: '',
  },
  {
    name: 'Small tertiary button aligned to the end',
    tag: 'cf-menu-button',
    settings: { label: 'Options', variant: 'tertiary', size: 'sm', align: 'end', items },
    html: '',
  },
];
