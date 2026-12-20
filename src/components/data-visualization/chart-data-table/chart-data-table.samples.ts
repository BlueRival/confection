import type { Sample } from '../../../../spec-support/sample.ts';

const table = (label: string, columns: string[], rows: string[][], open: boolean): string => {
  const head = columns.map((c, i) => `<th scope="col" class="cf-table__header-cell${i ? ' cf-chart-data-table__number' : ''}">${c}</th>`).join('');
  const body = rows
    .map(
      (r) =>
        `<tr class="cf-table__row">${r.map((c, i) => (i ? `<td class="cf-table__cell cf-chart-data-table__number">${c}</td>` : `<th scope="row" class="cf-table__cell cf-table__cell--row-header">${c}</th>`)).join('')}</tr>`,
    )
    .join('');
  return `<details class="cf-chart-data-table"${open ? ' open' : ''}><summary class="cf-chart-data-table__toggle">Show the data as a table</summary><div class="cf-table__wrapper cf-chart-data-table__scroll"><table class="cf-table cf-table--compact cf-chart-data-table__table"><caption class="cf-visually-hidden-text">${label}</caption><thead class="cf-table__head"><tr class="cf-table__row">${head}</tr></thead><tbody class="cf-table__body">${body}</tbody></table></div></details>`;
};

export const samples: readonly Sample[] = [
  {
    name: 'Open table of spend',
    html: table(
      'Spend by team, October 2026',
      ['Team', 'Spend, October 2026'],
      [
        ['Records team', '$58,280'],
        ['Storefront', '$43,490'],
        ['Billing', '$73,910'],
        ['Support', '$29,890'],
        ['Platform', '$24,010'],
      ],
      true,
    ),
  },
  {
    name: 'Open table of counts',
    html: table(
      'Open findings by severity',
      ['Severity', 'Open findings'],
      [
        ['Critical', '3'],
        ['High', '14'],
        ['Medium', '41'],
        ['Low', '67'],
      ],
      true,
    ),
  },
  {
    name: 'Closed table of rates',
    html: table(
      'Backup success rate',
      ['Team', 'Backups that succeeded'],
      [
        ['Records team', '99.6%'],
        ['Billing', '98.9%'],
        ['Support', '97.2%'],
        ['Storefront', '94.8%'],
      ],
      false,
    ),
  },
];
