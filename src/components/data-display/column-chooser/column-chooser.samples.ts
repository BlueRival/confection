import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const COLUMNS: SampleValue = [
  { key: 'name', label: 'Name', locked: true },
  { key: 'owner', label: 'Owner' },
  { key: 'region', label: 'Region' },
  { key: 'status', label: 'Status' },
  { key: 'cost', label: 'Monthly cost' },
  { key: 'created', label: 'Created' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Open, with two columns hidden',
    tag: 'cf-column-chooser',
    settings: { columns: COLUMNS, hidden: ['region', 'created'], defaultHidden: ['region', 'created'], open: true },
    html: '',
  },
  {
    name: 'Icon only, panel open at the end',
    tag: 'cf-column-chooser',
    settings: { columns: COLUMNS, hidden: [], defaultHidden: ['created'], iconOnly: true, align: 'end', open: true, label: 'Choose columns' },
    html: '',
  },
  {
    name: 'Closed button',
    tag: 'cf-column-chooser',
    settings: { columns: COLUMNS, hidden: ['cost'], defaultHidden: [], label: 'Table columns' },
    html: '',
  },
];
