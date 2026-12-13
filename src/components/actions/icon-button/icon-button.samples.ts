import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Primary action', tag: 'bx-icon-button', settings: { icon: 'plus', variant: 'primary', label: 'Add project' }, html: '' },
  { name: 'Toggle that is on, with a count', tag: 'bx-icon-button', settings: { icon: 'bell', label: 'Watch the project', toggle: true, pressed: true, size: 'lg', badge: '3', badgeLabel: '3 changes' }, html: '' },
  { name: 'Small, not available, with a dot', tag: 'bx-icon-button', settings: { icon: 'download', variant: 'tertiary', label: 'Download the January export', size: 'sm', disabled: true, dot: true, badgeLabel: 'new' }, html: '' },
];
