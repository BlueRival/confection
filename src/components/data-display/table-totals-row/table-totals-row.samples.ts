import type { Sample } from '../../../../spec-support/sample.ts';

const table = (foot: string, cls = 'bx-table'): string => `<table class="${cls}"><thead class="bx-table__head"><tr class="bx-table__row"><th scope="col" class="bx-table__header-cell">Workload</th><th scope="col" class="bx-table__header-cell bx-numeric-cell">Monthly cost</th></tr></thead><tbody class="bx-table__body"><tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">storefront-prod</th><td class="bx-table__cell bx-numeric-cell">$12,480</td></tr><tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">analytics-prod</th><td class="bx-table__cell bx-numeric-cell">$8,340</td></tr></tbody><tfoot class="bx-table__foot">${foot}</tfoot></table>`;
const total = (label: string, value: string, mod = ''): string => `<tr class="bx-table-totals-row${mod}"><th scope="row" class="bx-table-totals-row__label">${label}</th><td class="bx-table-totals-row__value">${value}</td></tr>`;

export const samples: readonly Sample[] = [
  { name: 'Total', html: table(total('Total', '$20,820')) },
  { name: 'Subtotal', html: table(total('Subtotal', '$20,820', ' bx-table-totals-row--subtotal')) },
  { name: 'Compact table with a total', html: table(total('Total', '$20,820', ' bx-table-totals-row--compact'), 'bx-table bx-table--compact') },
];
