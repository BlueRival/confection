import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'Open', value: 'open', icon: 'folder-open' },
  { label: 'Rename', value: 'rename', icon: 'edit' },
  { label: 'Copy link', value: 'copy', icon: 'link', divider: true },
  { label: 'Archive', value: 'archive', icon: 'archive', disabled: true },
  { label: 'Delete', value: 'delete', icon: 'trash', warning: true },
];

export const samples: readonly Sample[] = [
  { name: 'Menu with five actions on a row', tag: 'bx-context-menu', settings: { items, label: 'File actions' }, html: '<p data-context="file-1">Right click this row: budget-2026.csv</p>' },
  { name: 'Menu with a short list', tag: 'bx-context-menu', settings: { items: items.slice(0, 2) }, html: '<p data-context="note-1">Meeting notes</p>' },
  { name: 'Menu closed, opens by right click', tag: 'bx-context-menu', settings: { items, label: 'Row actions' }, html: '<ul><li data-context="row-1">Invoice 1001</li><li data-context="row-2">Invoice 1002</li><li data-context="row-3">Invoice 1003</li></ul>' },
];
