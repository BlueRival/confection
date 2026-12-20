import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const TEAMS: SampleValue = [
  { value: 'records', label: 'Records team' },
  { value: 'billing', label: 'Billing team' },
  { value: 'support', label: 'Support team' },
  { value: 'platform', label: 'Platform team' },
  { value: 'security', label: 'Security team' },
  { value: 'analytics', label: 'Analytics team' },
];
const GROUPED: SampleValue = [
  {
    group: 'Operations',
    options: [
      { value: 'platform', label: 'Platform team' },
      { value: 'support', label: 'Support team' },
    ],
  },
  {
    group: 'Finance',
    options: [
      { value: 'billing', label: 'Billing team' },
      { value: 'analytics', label: 'Analytics team' },
    ],
  },
  {
    group: 'Risk',
    options: [
      { value: 'security', label: 'Security team' },
      { value: 'records', label: 'Records team' },
    ],
  },
];

export const samples: readonly Sample[] = [
  {
    name: 'Two teams chosen',
    tag: 'cf-multiselect',
    settings: {
      label: 'Teams with access',
      hint: 'Choose every team that needs to see this project.',
      noun: 'teams',
      nounOne: 'team',
      options: TEAMS,
      values: ['records', 'platform'],
      required: true,
    },
    html: '',
  },
  {
    name: 'Open with groups',
    tag: 'cf-multiselect',
    settings: { label: 'Teams', noun: 'teams', nounOne: 'team', options: GROUPED, values: ['billing'], open: true },
    html: '',
  },
  {
    name: 'Empty with an error',
    tag: 'cf-multiselect',
    settings: {
      label: 'Teams with access',
      noun: 'teams',
      nounOne: 'team',
      options: TEAMS,
      values: [],
      placeholder: 'Search teams',
      error: 'Choose at least 1 team',
      required: true,
      open: true,
    },
    html: '',
  },
];
