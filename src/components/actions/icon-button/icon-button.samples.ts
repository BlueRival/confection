import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Primary action', tag: 'bx-icon-button', settings: { icon: 'plus', variant: 'primary', label: 'Add project' }, html: '' },
  { name: 'Toggle that is on', tag: 'bx-icon-button', settings: { icon: 'bell', label: 'Watch the project', toggle: true, pressed: true, size: 'lg' }, html: '' },
  { name: 'Link, small, not available', tag: 'bx-icon-button', settings: { icon: 'download', variant: 'tertiary', label: 'Download the January export', size: 'sm', disabled: true }, html: '' },
];
