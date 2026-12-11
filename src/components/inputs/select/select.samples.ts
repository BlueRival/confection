import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const TEAMS: SampleValue = [
  { value: 'records', label: 'Records team' },
  { value: 'billing', label: 'Billing team' },
  { value: 'support', label: 'Support team' },
];
const REGIONS: SampleValue = [
  { group: 'Central', options: [{ value: 'us-central1', label: 'us-central1 (Iowa)' }] },
  { group: 'East', options: [{ value: 'us-east4', label: 'us-east4 (Northern Virginia)' }, { value: 'us-east5', label: 'us-east5 (Columbus)' }] },
  { group: 'West', options: [{ value: 'us-west1', label: 'us-west1 (Oregon)' }, { value: 'us-west3', label: 'us-west3 (Salt Lake City)', disabled: true }] },
];

export const samples: readonly Sample[] = [
  { name: 'With a placeholder and hint', tag: 'bx-select', settings: { label: 'Team', hint: 'The team that owns the workload.', placeholder: 'Select a team', options: TEAMS, required: true }, html: '' },
  { name: 'Open with groups', tag: 'bx-select', settings: { label: 'Region', placeholder: 'Select a region', options: REGIONS, open: true }, html: '' },
  { name: 'Small with a chosen value and an error', tag: 'bx-select', settings: { label: 'Team', size: 'sm', value: 'billing', options: TEAMS, error: 'Select the team that owns the workload', open: true }, html: '' },
];
