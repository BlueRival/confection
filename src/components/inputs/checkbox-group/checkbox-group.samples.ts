import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ENVIRONMENTS: SampleValue = [
  { value: 'dev', label: 'Development' },
  { value: 'test', label: 'Test' },
  { value: 'prod', label: 'Production' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Options with one chosen',
    tag: 'cf-checkbox-group',
    settings: { label: 'Which environments do you need?', hint: 'Select all that apply.', required: true, options: ENVIRONMENTS, value: ['dev'] },
    html: '',
  },
  {
    name: 'Inline, with an error',
    tag: 'cf-checkbox-group',
    settings: {
      label: 'Which environments do you need?',
      inline: true,
      required: true,
      options: ENVIRONMENTS,
      value: [],
      error: 'Select at least one environment',
    },
    html: '',
  },
  {
    name: 'With select all and hints',
    tag: 'cf-checkbox-group',
    settings: {
      label: 'Which alerts should we send you?',
      selectAll: true,
      value: ['budget'],
      options: [
        { value: 'budget', label: 'Budget alerts', hint: 'An email at 50, 90, and 100 percent of the monthly budget.' },
        { value: 'findings', label: 'Security findings', hint: 'An email for each high or critical finding.' },
        { value: 'changes', label: 'Access changes', hint: 'An email when someone is added to or removed from the project.' },
        { value: 'invoices', label: 'Invoices', disabled: true },
      ],
    },
    html: '',
  },
];
