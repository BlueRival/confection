import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Unchecked, with a hint',
    tag: 'cf-checkbox',
    settings: { label: 'Send me budget alerts', hint: 'An email at 50, 90, and 100 percent of the monthly budget.', value: 'budget-alerts' },
    html: '',
  },
  { name: 'Checked and mixed', tag: 'cf-checkbox', settings: { label: 'All alerts', checked: true, indeterminate: true, optional: true }, html: '' },
  {
    name: 'Required, with an error',
    tag: 'cf-checkbox',
    settings: { label: 'I confirm the data classification is correct', required: true, error: 'Confirm the data classification to continue' },
    html: '',
  },
];
