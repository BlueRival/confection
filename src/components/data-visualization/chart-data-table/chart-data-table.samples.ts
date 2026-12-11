import type { Sample } from '../../../../spec-support/sample.ts';

const table = (label: string, columns: string[], rows: string[][], open: boolean): string => {
  const head = columns.map((c, i) => `<th scope="col" class="bx-table__header-cell${i ? ' bx-chart-data-table__number' : ''}">${c}</th>`).join('');
  const body = rows.map((r) => `<tr class="bx-table__row">${r.map((c, i) => (i ? `<td class="bx-table__cell bx-chart-data-table__number">${c}</td>` : `<th scope="row" class="bx-table__cell bx-table__cell--row-header">${c}</th>`)).join('')}</tr>`).join('');
  return `<details class="bx-chart-data-table"${open ? ' open' : ''}><summary class="bx-chart-data-table__toggle">Show the data as a table</summary><div class="bx-table__wrapper bx-chart-data-table__scroll"><table class="bx-table bx-table--compact bx-chart-data-table__table"><caption class="bx-visually-hidden-text">${label}</caption><thead class="bx-table__head"><tr class="bx-table__row">${head}</tr></thead><tbody class="bx-table__body">${body}</tbody></table></div></details>`;
};

export const samples: readonly Sample[] = [
  { name: 'Open table of spend', html: table('Spend by team, October 2026', ['Team', 'Spend, October 2026'], [['Records team', '$58,280'], ['Storefront', '$43,490'], ['Billing', '$73,910'], ['Support', '$29,890'], ['Platform', '$24,010']], true) },
  { name: 'Open table of counts', html: table('Open findings by severity', ['Severity', 'Open findings'], [['Critical', '3'], ['High', '14'], ['Medium', '41'], ['Low', '67']], true) },
  { name: 'Closed table of rates', html: table('Backup success rate', ['Team', 'Backups that succeeded'], [['Records team', '99.6%'], ['Billing', '98.9%'], ['Support', '97.2%'], ['Storefront', '94.8%']], false) },
];
