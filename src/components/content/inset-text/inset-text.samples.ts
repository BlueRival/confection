import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Default', html: '<div class="cf-inset-text"><p>Payments are due within 30 days of the invoice date.</p></div>' },
  { name: 'Brand border', html: '<div class="cf-inset-text cf-inset-text--brand"><p>Payments are due within 30 days of the invoice date.</p></div>' },
  {
    name: 'Two paragraphs',
    html: '<div class="cf-inset-text"><p>Payments are due within 30 days of the invoice date. The date is in the top right corner of the invoice. A payment counts on the day it reaches the account, not on the day it is sent.</p><p>Payments received after that date are charged interest from the first day. To agree on a later date, write to the billing team before the 30 days end.</p></div>',
  },
];
