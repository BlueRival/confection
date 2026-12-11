import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Error', tag: 'bx-inline-validation-message', settings: { variant: 'error' }, html: 'Enter a project name of 3 to 30 characters.' },
  { name: 'Success', tag: 'bx-inline-validation-message', settings: { variant: 'success' }, html: 'The name storefront-prod is available.' },
  { name: 'Error about a format', tag: 'bx-inline-validation-message', html: 'Use lowercase letters, numbers, and hyphens only.' },
];
