import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Information', tag: 'cf-inline-message', settings: { variant: 'info' }, html: 'Costs update once a day at 02:00 UTC.' },
  {
    name: 'Success with an action, a warning, and the plain error of a field',
    html: `<div class="cf-stack">
  <cf-inline-message variant="success" action="View the report" action-href="#report" live="status">Budget saved for storefront-prod.</cf-inline-message>
  <cf-inline-message variant="warning">The budget ends in 3 days.</cf-inline-message>
  <cf-inline-message variant="error" plain id="amount-error">Enter an amount in dollars, such as 1,250.</cf-inline-message>
  <cf-inline-message variant="success" plain>The amount is within the budget.</cf-inline-message>
</div>`,
  },
  {
    name: 'Error that is announced',
    tag: 'cf-inline-message',
    settings: { variant: 'error', action: 'Try again', actionHref: '#retry', live: 'alert' },
    html: 'The budget could not be saved.',
  },
];
