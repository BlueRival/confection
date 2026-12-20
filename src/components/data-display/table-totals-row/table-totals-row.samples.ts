import type { Sample } from '../../../../spec-support/sample.ts';

const table = (foot: string, cls = 'cf-table'): string =>
  `<table class="${cls}"><thead class="cf-table__head"><tr class="cf-table__row"><th scope="col" class="cf-table__header-cell">Workload</th><th scope="col" class="cf-table__header-cell cf-numeric-cell">Monthly cost</th></tr></thead><tbody class="cf-table__body"><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">storefront-prod</th><td class="cf-table__cell cf-numeric-cell">$12,480</td></tr><tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">analytics-prod</th><td class="cf-table__cell cf-numeric-cell">$8,340</td></tr></tbody><tfoot class="cf-table__foot">${foot}</tfoot></table>`;
const total = (label: string, value: string, mod = ''): string =>
  `<tr class="cf-table-totals-row${mod}"><th scope="row" class="cf-table-totals-row__label">${label}</th><td class="cf-table-totals-row__value">${value}</td></tr>`;

export const samples: readonly Sample[] = [
  { name: 'Total', html: table(total('Total', '$20,820')) },
  { name: 'Subtotal', html: table(total('Subtotal', '$20,820', ' cf-table-totals-row--subtotal')) },
  { name: 'Compact table with a total', html: table(total('Total', '$20,820', ' cf-table-totals-row--compact'), 'cf-table cf-table--compact') },
];
