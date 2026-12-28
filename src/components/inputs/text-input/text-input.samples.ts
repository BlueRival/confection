import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Project name with a hint, and a count that shows when it is too long',
    tag: 'cf-text-input',
    settings: {
      label: 'Project name',
      hint: 'Use lowercase letters, numbers, and hyphens. For example, storefront-prod.',
      required: true,
      maxlength: 24,
      characterCount: 'over',
      value: 'storefront-production-europe',
    },
    html: '',
  },
  {
    name: 'Prefix, fixed width, small, with a button that clears it',
    tag: 'cf-text-input',
    settings: {
      label: 'Monthly budget, in dollars',
      prefixText: '$',
      width: '10',
      size: 'sm',
      clearable: true,
      value: '12,500',
      inputmode: 'numeric',
    },
    html: '',
  },
  {
    name: 'Floating label with an icon and an error',
    tag: 'cf-text-input',
    settings: {
      floatingLabel: true,
      label: 'Email address',
      type: 'email',
      iconStart: 'mail',
      value: 'dana.ortiz',
      autocomplete: 'email',
      error: 'Enter an email address in the format name@example.test',
      required: true,
    },
    html: '',
  },
];
