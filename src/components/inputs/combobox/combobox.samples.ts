import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const OPTIONS: SampleValue = [
  { value: 'records', label: 'Records team' },
  { value: 'storefront', label: 'Storefront team' },
  { value: 'billing', label: 'Billing team' },
  { value: 'support', label: 'Support team' },
  { value: 'research', label: 'Research team' },
];
const GROUPED: SampleValue = [
  {
    group: 'Customer facing',
    options: [
      { value: 'storefront', label: 'Storefront team', icon: 'cart' },
      { value: 'support', label: 'Support team', icon: 'help' },
    ],
  },
  {
    group: 'Internal',
    options: [
      { value: 'records', label: 'Records team', icon: 'folder' },
      { value: 'billing', label: 'Billing team', icon: 'receipt' },
      { value: 'research', label: 'Research team', icon: 'search' },
    ],
  },
];

export const samples: readonly Sample[] = [
  {
    name: 'With a value and a button that clears it',
    tag: 'cf-combobox',
    settings: { label: 'Team', hint: 'Start typing the name of the team.', clearable: true, required: true, options: OPTIONS, value: 'records' },
    html: '',
  },
  {
    name: 'Open list, with a name that the user typed',
    tag: 'cf-combobox',
    settings: {
      label: 'Team',
      placeholder: 'Find or add a team',
      options: OPTIONS,
      allowCustom: true,
      clearable: true,
      value: 'Design team',
      open: true,
    },
    html: '',
  },
  {
    name: 'Open, grouped, with an error',
    tag: 'cf-combobox',
    settings: { label: 'Team', options: GROUPED, open: true, error: 'Choose a team from the list' },
    html: '',
  },
];
