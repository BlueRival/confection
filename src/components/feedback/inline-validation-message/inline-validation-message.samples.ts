import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Error', tag: 'cf-inline-validation-message', settings: { variant: 'error' }, html: 'Enter a project name of 3 to 30 characters.' },
  { name: 'Success', tag: 'cf-inline-validation-message', settings: { variant: 'success' }, html: 'The name storefront-prod is available.' },
  { name: 'Error about a format', tag: 'cf-inline-validation-message', html: 'Use lowercase letters, numbers, and hyphens only.' },
];
