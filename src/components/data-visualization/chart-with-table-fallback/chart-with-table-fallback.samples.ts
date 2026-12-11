import type { Sample } from '../../../../spec-support/sample.ts';

const fallback = (placeholder: string, summary: string, columns: string[], rows: string[][], open: boolean): string => {
  const head = columns.map((c) => `<th scope="col" class="bx-table__header-cell">${c}</th>`).join('');
  const body = rows.map((r) => `<tr class="bx-table__row">${r.map((c) => `<td class="bx-table__cell">${c}</td>`).join('')}</tr>`).join('');
  return `<figure class="bx-chart-with-table-fallback"><div class="bx-chart-with-table-fallback__chart">${placeholder}</div><figcaption class="bx-chart-with-table-fallback__summary">${summary}</figcaption><details${open ? ' open' : ''}><summary class="bx-chart-with-table-fallback__toggle">Show the data as a table</summary><div class="bx-chart-with-table-fallback__table"><table class="bx-table bx-table--compact"><thead class="bx-table__head"><tr class="bx-table__row">${head}</tr></thead><tbody class="bx-table__body">${body}</tbody></table></div></details></figure>`;
};

export const samples: readonly Sample[] = [
  { name: 'Table closed', html: fallback('Line chart of daily spend', 'Billing stayed the highest, at $2,480 on October 30.', ['Date', 'Billing', 'Support'], [['Oct 1', '$2,230', '$1,830'], ['Oct 15', '$2,310', '$1,870'], ['Oct 30', '$2,480', '$2,056']], false) },
  { name: 'Table open', html: fallback('Bar chart of spend by team', 'Billing spent the most in October 2026, $73,910.', ['Team', 'Spend'], [['Records team', '$58,280'], ['Storefront', '$43,490'], ['Billing', '$73,910'], ['Support', '$29,890']], true) },
  { name: 'Counts table open', html: fallback('Bar chart of open findings', 'Most open findings are low severity.', ['Severity', 'Open findings'], [['Critical', '3'], ['High', '14'], ['Medium', '41'], ['Low', '67']], true) },
];
