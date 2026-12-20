import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Open, default',
    tag: 'cf-confirmation-dialog',
    settings: {
      open: true,
      heading: 'Submit the access request?',
      message: 'The owner of storefront-prod gets an email and replies within 2 business days.',
      confirmLabel: 'Submit request',
      cancelLabel: 'Cancel',
    },
    html: '',
  },
  {
    name: 'Open, warning',
    tag: 'cf-confirmation-dialog',
    settings: {
      open: true,
      heading: 'Remove access for Jordan Reyes?',
      message: 'Jordan loses access to storefront-prod right away. You can grant access again later.',
      confirmLabel: 'Remove access',
      variant: 'warning',
    },
    html: '',
  },
  {
    name: 'Open, warning with typed text',
    tag: 'cf-confirmation-dialog',
    settings: {
      open: true,
      heading: 'Delete project storefront-prod?',
      message: 'The project and its 14 services and 3 databases are deleted. The project is kept for 30 days, then removed for good.',
      confirmLabel: 'Delete project',
      variant: 'warning',
      requireText: 'storefront-prod',
    },
    html: '',
  },
];
