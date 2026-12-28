import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'Edit', value: 'edit', icon: 'edit' },
  { label: 'Duplicate', value: 'duplicate', icon: 'copy' },
  { label: 'Share', value: 'share', icon: 'link', disabled: true },
  {
    label: 'Export as',
    icon: 'download',
    items: [
      { label: 'PDF', value: 'pdf' },
      { label: 'Word', value: 'word' },
    ],
  },
  { label: 'Delete', value: 'delete', icon: 'trash', warning: true, divider: true },
];

const view: SampleValue[] = [
  { label: 'Show totals', value: 'totals', type: 'checkbox', checked: true, shortcut: 'Alt+T', heading: 'Columns' },
  { label: 'Show notes', value: 'notes', type: 'checkbox' },
  { label: 'Newest first', value: 'newest', type: 'radio', checked: true, heading: 'Order', divider: true },
  { label: 'Oldest first', value: 'oldest', type: 'radio' },
];

export const samples: readonly Sample[] = [
  { name: 'Secondary menu, open', tag: 'cf-dropdown-menu', settings: { label: 'Actions', items, open: true }, html: '' },
  {
    name: 'Primary large menu of choices with an icon, aligned to the end, open',
    tag: 'cf-dropdown-menu',
    settings: { label: 'View', iconStart: 'eye', variant: 'primary', size: 'lg', align: 'end', open: true, items: view },
    html: '',
  },
  {
    name: 'Small icon only menu that is not available',
    tag: 'cf-dropdown-menu',
    settings: { label: 'More options', show: 'icon', size: 'sm', disabled: true, items },
    html: '',
  },
];
