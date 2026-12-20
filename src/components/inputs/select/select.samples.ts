import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const TEAMS: SampleValue = [
  { value: 'records', label: 'Records team' },
  { value: 'billing', label: 'Billing team' },
  { value: 'support', label: 'Support team' },
];
const REGIONS: SampleValue = [
  { group: 'Central', options: [{ value: 'central-1', label: 'Central 1' }] },
  {
    group: 'East',
    options: [
      { value: 'east-1', label: 'East 1' },
      { value: 'east-2', label: 'East 2' },
    ],
  },
  {
    group: 'West',
    options: [
      { value: 'west-1', label: 'West 1' },
      { value: 'west-2', label: 'West 2', disabled: true },
    ],
  },
];

export const samples: readonly Sample[] = [
  {
    name: 'With a placeholder and hint',
    tag: 'cf-select',
    settings: { label: 'Team', hint: 'The team that owns the workload.', placeholder: 'Select a team', options: TEAMS, required: true },
    html: '',
  },
  {
    name: 'Open with groups',
    tag: 'cf-select',
    settings: { label: 'Region', placeholder: 'Select a region', options: REGIONS, open: true },
    html: '',
  },
  {
    name: 'Small with a chosen value and an error',
    tag: 'cf-select',
    settings: { label: 'Team', size: 'sm', value: 'billing', options: TEAMS, error: 'Select the team that owns the workload', open: true },
    html: '',
  },
];
