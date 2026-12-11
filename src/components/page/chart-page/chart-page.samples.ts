import type { Sample } from '../../../../spec-support/sample.ts';

const select = (label: string, hint = ''): string => `<bx-select slot="filters" label="${label}"${hint ? ` hint="${hint}"` : ''}></bx-select>`;
const lineSvg = (points: string): string => `<svg viewBox="0 0 300 100" role="img" aria-label="Line chart of daily spend" width="100%" height="120"><polyline points="${points}" fill="none" stroke="currentColor" stroke-width="3"></polyline></svg>`;
const barsSvg = (heights: readonly number[]): string =>
  `<svg viewBox="0 0 300 100" role="img" aria-label="Bar chart" width="100%" height="120">${heights.map((h, i) => `<rect x="${10 + i * 48}" y="${100 - h}" width="30" height="${h}" fill="currentColor"></rect>`).join('')}</svg>`;
const card = (heading: string, takeaway: string, chart: string, eyebrow = 'Last 30 days'): string =>
  `<bx-chart-card eyebrow="${eyebrow}" heading="${heading}" level="3" takeaway="${takeaway}" as-of="October 30, 2026, 6:00 a.m. UTC" source="Billing export">${chart}</bx-chart-card>`;
const item = (body: string, wide = false): string => `<bx-chart-page-item${wide ? ' wide' : ''}>${body}</bx-chart-page-item>`;
const LINE = lineSvg('0,70 40,60 80,66 120,40 160,48 200,30 240,36 300,20');
const BARS = barsSvg([30, 55, 80, 45, 65, 20]);

export const samples: readonly Sample[] = [
  {
    name: 'Filters and a wide chart',
    tag: 'bx-chart-page',
    settings: {
      eyebrow: 'Budgets and security',
      heading: 'Platform spend and findings',
      statement: 'October 1, 2026 to October 30, 2026, all teams',
      lead: 'Spend and open security findings for the teams on the platform. The filters apply to every chart on this page.',
    },
    html: [select('Period', 'The last day is October 30, 2026.'), select('Team'), item(card('Daily spend compared with the budget', '2 days in this period went over the daily budget.', LINE), true), item(card('Spend by service', 'Compute is the largest service.', BARS)), item(card('Open findings by severity', '3 critical findings need a fix by November 6, 2026.', BARS, 'As of October 30, 2026'))].join(''),
  },
  {
    name: 'No filters, two charts',
    tag: 'bx-chart-page',
    settings: { heading: 'Spend by environment', headingLevel: 2, statement: 'September 2026, production and test' },
    html: [item(card('Production spend', 'Production grew 6 percent.', LINE, 'September 2026')), item(card('Test spend', 'Test stayed flat.', BARS, 'September 2026'))].join(''),
  },
  {
    name: 'Custom filters label',
    tag: 'bx-chart-page',
    settings: { eyebrow: 'Security', heading: 'Open findings', lead: 'Findings that are open in the storefront projects.', filterLabel: 'Choose what to show', statement: 'As of October 30, 2026' },
    html: [select('Severity'), item(card('Findings by severity', '12 findings are open.', BARS, 'As of October 30, 2026'), true)].join(''),
  },
];
