import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Success with an action',
    tag: 'cf-toast',
    settings: { variant: 'success', actionLabel: 'Undo', duration: 0 },
    html: 'Project storefront-prod created',
  },
  { name: 'Error message', tag: 'cf-toast', settings: { variant: 'error', duration: 0 }, html: 'The export failed. Try again.' },
  {
    name: 'Toasts in a region',
    tag: 'cf-toast-region',
    html: '<cf-toast variant="info" duration="0">Costs updated</cf-toast><cf-toast variant="warning" duration="0">Budget is at 90 percent</cf-toast>',
  },
];
