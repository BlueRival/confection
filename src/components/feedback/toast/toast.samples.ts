import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Success with an action', tag: 'bx-toast', settings: { variant: 'success', actionLabel: 'Undo', duration: 0 }, html: 'Project storefront-prod created' },
  { name: 'Error message', tag: 'bx-toast', settings: { variant: 'error', duration: 0 }, html: 'The export failed. Try again.' },
  { name: 'Toasts in a region', tag: 'bx-toast-region', html: '<bx-toast variant="info" duration="0">Costs updated</bx-toast><bx-toast variant="warning" duration="0">Budget is at 90 percent</bx-toast>' },
];
