import type { Sample } from '../../../../spec-support/sample.ts';

const fallback = (chart: string, summary: string, columns: string[], rows: string[][], open: boolean): string => {
  const head = columns.map((c) => `<th scope="col" class="cf-table__header-cell">${c}</th>`).join('');
  const body = rows.map((r) => `<tr class="cf-table__row">${r.map((c) => `<td class="cf-table__cell">${c}</td>`).join('')}</tr>`).join('');
  return `<figure class="cf-chart-with-table-fallback"><div class="cf-chart-with-table-fallback__chart">${chart}</div><figcaption class="cf-chart-with-table-fallback__summary">${summary}</figcaption><details${open ? ' open' : ''}><summary class="cf-chart-with-table-fallback__toggle">Show the data as a table</summary><div class="cf-chart-with-table-fallback__table"><table class="cf-table cf-table--compact"><thead class="cf-table__head"><tr class="cf-table__row">${head}</tr></thead><tbody class="cf-table__body">${body}</tbody></table></div></details></figure>`;
};

// A small drawing of the data, so that the sample shows a chart above its table. The chart area is 3 wide and 1 high.
const FRAME = 'viewBox="0 0 480 160" style="inline-size: 100%; block-size: 100%" role="img"';
const WORDS = 'style="fill: var(--cf-color-text-secondary); font-size: 11px"';
const AXIS = '<line x1="20" y1="132" x2="460" y2="132" style="stroke: var(--cf-color-border-strong)"></line>';

const bars = (label: string, names: readonly string[], values: readonly number[]): string => {
  const top = Math.max(...values);
  const step = 440 / values.length;
  const drawn = values.map((value, i) => {
    const height = Math.round((value / top) * 108);
    const x = Math.round(20 + step * i + step / 2);
    return `<rect x="${x - 30}" y="${132 - height}" width="60" height="${height}" style="fill: var(--cf-color-dataviz-categorical-1)"></rect><text x="${x}" y="150" text-anchor="middle" ${WORDS}>${names[i] ?? ''}</text>`;
  });
  return `<svg ${FRAME} aria-label="${label}">${drawn.join('')}${AXIS}</svg>`;
};

const lines = (label: string, series: readonly { name: string; values: readonly number[] }[]): string => {
  const all = series.flatMap((one) => one.values);
  const [low, high] = [Math.min(...all), Math.max(...all)];
  const drawn = series.map((one, index) => {
    const points = one.values.map((value, i) => ({
      x: Math.round(30 + (360 / (one.values.length - 1)) * i),
      y: Math.round(122 - ((value - low) / (high - low)) * 100),
    }));
    const last = points.at(-1) ?? { x: 0, y: 0 };
    return `<polyline points="${points.map((at) => `${at.x},${at.y}`).join(' ')}" style="fill: none; stroke: var(--cf-color-dataviz-categorical-${index + 1}); stroke-width: 2"></polyline><text x="${last.x + 8}" y="${last.y + 4}" ${WORDS}>${one.name}</text>`;
  });
  return `<svg ${FRAME} aria-label="${label}">${drawn.join('')}${AXIS}</svg>`;
};

export const samples: readonly Sample[] = [
  {
    name: 'A chart of the library has the sentence and the table built in',
    html: '<cf-bar-chart data-inner="findings" label="Open findings by severity" size="sm" category-label="Severity" value-label="Open findings" summary="Most open findings are low severity."></cf-bar-chart>',
    inner: {
      findings: {
        data: [
          { label: 'Critical', value: 3 },
          { label: 'High', value: 14 },
          { label: 'Medium', value: 41 },
          { label: 'Low', value: 67 },
        ],
      },
    },
  },
  {
    name: 'A chart from elsewhere, with the table closed',
    html: fallback(
      lines('Line chart of daily spend', [
        { name: 'Billing', values: [2230, 2310, 2480] },
        { name: 'Support', values: [1830, 1870, 2056] },
      ]),
      'Billing stayed the highest, at $2,480 on October 30.',
      ['Date', 'Billing', 'Support'],
      [
        ['Oct 1', '$2,230', '$1,830'],
        ['Oct 15', '$2,310', '$1,870'],
        ['Oct 30', '$2,480', '$2,056'],
      ],
      false,
    ),
  },
  {
    name: 'A chart from elsewhere, with the table open',
    html: fallback(
      bars('Bar chart of spend by team', ['Records team', 'Storefront', 'Billing', 'Support'], [58280, 43490, 73910, 29890]),
      'Billing spent the most in October 2026, $73,910.',
      ['Team', 'Spend'],
      [
        ['Records team', '$58,280'],
        ['Storefront', '$43,490'],
        ['Billing', '$73,910'],
        ['Support', '$29,890'],
      ],
      true,
    ),
  },
];
