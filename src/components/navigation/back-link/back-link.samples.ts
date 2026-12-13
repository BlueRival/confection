import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Back to the parent page', tag: 'cf-back-link', settings: { parent: 'Projects', href: '#projects' }, html: '' },
  { name: 'Back to a report list', tag: 'cf-back-link', settings: { parent: 'All reports', href: '#reports' }, html: '' },
  { name: 'Back to the account settings', tag: 'cf-back-link', settings: { parent: 'Account settings', href: '#account' }, html: '' },
];
