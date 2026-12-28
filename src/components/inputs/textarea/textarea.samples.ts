import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Business justification',
    tag: 'cf-textarea',
    settings: { label: 'Business justification', hint: 'Say what the access is for and who approved it.', required: true },
    html: '',
  },
  {
    name: 'With character count',
    tag: 'cf-textarea',
    settings: {
      label: 'Business justification',
      maxlength: 500,
      characterCount: 'always',
      value: 'The Records team needs read access to the billing export for the October 2026 reconciliation.',
      rows: 4,
    },
    html: '',
  },
  {
    name: 'Read-only',
    tag: 'cf-textarea',
    settings: {
      label: 'Approver comment',
      value: 'Approved for 90 days. Renew in January 2027.',
      readonly: true,
      rows: 3,
      hint: 'Added by the approver. You cannot change it.',
    },
    html: '',
  },
];
