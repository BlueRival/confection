import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Amount in dollars",
    html: "<p class=\"bx-numeric-text\">$48,200.00</p>",
  },
  {
    name: "Percentage",
    html: "<p class=\"bx-numeric-text\">62.5%</p>",
  },
  {
    name: "Count",
    html: "<p class=\"bx-numeric-text\">1,284,903</p>",
  },
];
