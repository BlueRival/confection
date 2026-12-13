import type { Sample } from '../../../../spec-support/sample.ts';

const table = (rows: string): string => `<table class="bx-table"><thead class="bx-table__head"><tr class="bx-table__row"><th scope="col" class="bx-table__header-cell">Project</th><th scope="col" class="bx-table__header-cell bx-numeric-cell">Monthly cost</th></tr></thead><tbody class="bx-table__body">${rows}</tbody></table>`;
const row = (name: string, value: string, cls = 'bx-numeric-cell'): string => `<tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">${name}</th><td class="bx-table__cell ${cls}">${value}</td></tr>`;

export const samples: readonly Sample[] = [
  { name: 'Column of amounts', html: table(row('storefront-prod', '$12,480.00') + row('storefront-test', '$1,920.50') + row('analytics-prod', '$8,340.00')) },
  { name: 'Amounts with a total', html: table(row('storefront-prod', '$12,480.00') + row('analytics-prod', '$8,340.00') + row('Total', '$20,820.00', 'bx-numeric-cell bx-numeric-cell--total')) },
  { name: 'Percentages and counts', html: table(row('Requests', '1,204') + row('Error rate', '0.8%') + row('Median time', '240 ms')) },
];
