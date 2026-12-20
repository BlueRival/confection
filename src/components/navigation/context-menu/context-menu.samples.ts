import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'Open', value: 'open', icon: 'folder-open' },
  { label: 'Rename', value: 'rename', icon: 'edit', shortcut: 'F2' },
  { label: 'Copy link', value: 'copy', icon: 'link', divider: true },
  { label: 'Archive', value: 'archive', icon: 'archive', disabled: true },
  { label: 'Delete', value: 'delete', icon: 'trash', warning: true },
];

export const samples: readonly Sample[] = [
  {
    name: 'Menu with five actions, opens by right click',
    tag: 'cf-context-menu',
    settings: { items, label: 'File actions' },
    html: '<p data-context="file-1">Right click this row to open the menu: budget-2026.csv</p>',
  },
  {
    name: 'Menu with a short list, opens by right click',
    tag: 'cf-context-menu',
    settings: { items: items.slice(0, 2) },
    html: '<p data-context="note-1">Right click this row to open the menu: Meeting notes</p>',
  },
  {
    name: 'Menu on an invoice row, opens by right click',
    tag: 'cf-context-menu',
    settings: {
      items: [...items, { label: 'Paid', value: 'paid', type: 'checkbox', checked: true, heading: 'Status', divider: true }],
      label: 'Row actions',
    },
    html: '<p data-context="row-1">Right click this row to open the menu: Invoice 1001</p>',
  },
];
