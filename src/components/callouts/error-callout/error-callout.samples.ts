import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Single problem with a link',
    tag: 'cf-error-callout',
    settings: { heading: 'Payment was declined', live: true },
    html: 'Your bank did not approve the payment of $184.00. Check the card number and the expiration date, or use a different card.<a slot="actions" href="#card">Try a different card</a>',
  },
  {
    name: 'Form errors list',
    tag: 'cf-error-callout',
    settings: {
      heading: 'There is a problem',
      live: true,
      errors: [
        { href: '#id-number', text: 'Enter your 9-digit ID number' },
        { href: '#record-date', text: 'Enter the date in the form MM/DD/YYYY' },
        { href: '#amount', text: 'Enter an amount of $0.00 or more' },
      ],
    },
    html: 'The form was not submitted. Fix these 3 errors and submit it again.',
  },
  {
    name: 'Shown on page load',
    tag: 'cf-error-callout',
    settings: { heading: 'Your session expired' },
    html: 'You were signed out after 20 minutes of no activity. Sign in again to continue your application.<a slot="actions" href="#sign-in">Sign in</a>',
  },
];
