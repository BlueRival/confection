import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'Edit', value: 'edit', icon: 'edit' },
  { label: 'Duplicate', value: 'duplicate', icon: 'copy' },
  { label: 'Export', value: 'export', icon: 'download', disabled: true },
  { label: 'Delete', value: 'delete', icon: 'trash', warning: true, divider: true },
];

export const samples: readonly Sample[] = [
  { name: 'Secondary menu, open', tag: 'bx-dropdown-menu', settings: { label: 'Actions', items, open: true }, html: '' },
  { name: 'Primary large menu aligned to the end, open', tag: 'bx-dropdown-menu', settings: { label: 'Create', variant: 'primary', size: 'lg', align: 'end', open: true, items: items.slice(0, 2) }, html: '' },
  { name: 'Small icon only menu that is not available', tag: 'bx-dropdown-menu', settings: { label: 'More options', iconOnly: true, size: 'sm', disabled: true, items }, html: '' },
];
