import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Open, warning',
    tag: 'cf-confirmation-dialog',
    settings: {
      open: true,
      heading: 'Send the notice to 1,240 customers?',
      message: 'Every customer with an open order gets the email right away. An email that was sent cannot be called back.',
      confirmLabel: 'Send the notice',
      cancelLabel: 'Keep as a draft',
      variant: 'warning',
    },
    html: '',
  },
  {
    name: 'Open, removes access',
    tag: 'cf-confirmation-dialog',
    settings: {
      open: true,
      heading: 'Remove access for Jordan Reyes?',
      message: 'Jordan loses access to storefront-prod right away. You can grant access again later.',
      confirmLabel: 'Remove access',
      variant: 'destructive',
    },
    html: '',
  },
  {
    name: 'Open, deletes, with a name to type',
    tag: 'cf-confirmation-dialog',
    settings: {
      open: true,
      heading: 'Delete project storefront-prod?',
      message: 'The project and its 14 services and 3 databases are deleted. The project is kept for 30 days, then removed for good.',
      confirmLabel: 'Delete project',
      variant: 'destructive',
      requireText: 'storefront-prod',
    },
    html: '',
  },
];
