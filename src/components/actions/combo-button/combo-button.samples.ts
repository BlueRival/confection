import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const SAVE: SampleValue = [
  { label: 'Save as draft', value: 'draft', icon: 'document' },
  { label: 'Save and request review', value: 'review', icon: 'person' },
  { label: 'Schedule for later', value: 'schedule', icon: 'calendar', disabled: true },
  { label: 'Discard changes', value: 'discard', icon: 'trash', warning: true, divider: true },
];
const EXPORT: SampleValue = [
  { label: 'CSV (.csv)', value: 'csv' },
  { label: 'Spreadsheet (.xlsx)', value: 'xlsx' },
  { label: 'PDF (.pdf)', value: 'pdf' },
];

export const samples: readonly Sample[] = [
  { name: 'Save, with other ways to save', tag: 'cf-combo-button', settings: { items: SAVE, label: 'Save request' }, html: '' },
  {
    name: 'Export: the whole button opens the list of file formats',
    tag: 'cf-combo-button',
    settings: { items: EXPORT, menuOnly: true, label: 'Export', iconStart: 'download', variant: 'secondary', size: 'lg' },
    html: '',
  },
  { name: 'Open, small', tag: 'cf-combo-button', settings: { items: SAVE, label: 'Save request', open: true, size: 'sm' }, html: '' },
];
