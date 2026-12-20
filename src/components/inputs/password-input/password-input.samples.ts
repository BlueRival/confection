import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Sign in', tag: 'cf-password-input', settings: { label: 'Password', required: true }, html: '' },
  {
    name: 'New password with rules',
    tag: 'cf-password-input',
    settings: {
      label: 'New password',
      hint: 'Use at least 12 characters. A phrase of 4 or more words works well.',
      autocomplete: 'new-password',
      minlength: 12,
      required: true,
    },
    html: '',
  },
  {
    name: 'Shown, with an error',
    tag: 'cf-password-input',
    settings: { label: 'Password', value: 'summer2026', shown: true, error: 'Enter a password that is at least 12 characters', required: true },
    html: '',
  },
];
