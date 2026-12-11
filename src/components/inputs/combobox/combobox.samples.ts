import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const OPTIONS: SampleValue = [
  { value: 'records', label: 'Records team' },
  { value: 'storefront', label: 'Storefront team' },
  { value: 'billing', label: 'Billing team' },
  { value: 'support', label: 'Support team' },
  { value: 'research', label: 'Research team' },
];
const GROUPED: SampleValue = [
  { group: 'Customer facing', options: [{ value: 'storefront', label: 'Storefront team' }, { value: 'support', label: 'Support team' }] },
  { group: 'Internal', options: [{ value: 'records', label: 'Records team' }, { value: 'billing', label: 'Billing team' }, { value: 'research', label: 'Research team' }] },
];

export const samples: readonly Sample[] = [
  { name: 'With a value', tag: 'bx-combobox', settings: { label: 'Team', hint: 'Start typing the name of the team.', required: true, options: OPTIONS, value: 'records' }, html: '' },
  { name: 'Open list', tag: 'bx-combobox', settings: { label: 'Team', placeholder: 'Find a team', options: OPTIONS, open: true }, html: '' },
  { name: 'Open, grouped, with an error', tag: 'bx-combobox', settings: { label: 'Team', options: GROUPED, open: true, error: 'Choose a team from the list' }, html: '' },
];
