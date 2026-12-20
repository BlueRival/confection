import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ENVIRONMENTS: SampleValue = [
  { value: 'dev', label: 'Development' },
  { value: 'test', label: 'Test' },
  { value: 'prod', label: 'Production' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Environment choice',
    tag: 'cf-radio-group',
    settings: { label: 'Which environment is this for?', hint: 'You can add the others later.', options: ENVIRONMENTS, required: true },
    html: '',
  },
  {
    name: 'Inline with a chosen value',
    tag: 'cf-radio-group',
    settings: { label: 'Which environment is this for?', options: ENVIRONMENTS, inline: true, value: 'test' },
    html: '',
  },
  {
    name: 'Hints, a disabled option, and an error',
    tag: 'cf-radio-group',
    settings: {
      label: 'How should we notify you about findings?',
      error: 'Select how to be notified',
      required: true,
      options: [
        { value: 'immediate', label: 'Right away', hint: 'One email for each high or critical finding.' },
        { value: 'daily', label: 'Daily summary', hint: 'One email at 7 AM UTC.' },
        { value: 'weekly', label: 'Weekly summary', hint: 'Not available until the agreement is renewed in 2027.', disabled: true },
      ],
    },
    html: '',
  },
];
