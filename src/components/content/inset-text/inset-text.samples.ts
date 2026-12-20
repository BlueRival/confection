import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Default', html: '<div class="cf-inset-text"><p>Payments are due within 30 days of the invoice date.</p></div>' },
  { name: 'Brand border', html: '<div class="cf-inset-text cf-inset-text--brand"><p>Payments are due within 30 days of the invoice date.</p></div>' },
  {
    name: 'Two paragraphs',
    html: '<div class="cf-inset-text"><p>Payments are due within 30 days of the invoice date.</p><p>Payments received after that date are charged interest.</p></div>',
  },
];
