import type { Example } from '../../spec-support/sample.ts';

const WEEKS = [
  'Jul 27',
  'Aug 3',
  'Aug 10',
  'Aug 17',
  'Aug 24',
  'Aug 31',
  'Sep 7',
  'Sep 14',
  'Sep 21',
  'Sep 28',
  'Oct 5',
  'Oct 12',
  'Oct 19',
  'Oct 26',
];
const CLOSED = [9, 12, 7, 11, 14, 10, 8, 13, 15, 12, 9, 16, 14, 17];

// The average of a week and the weeks before it, to one decimal. A week that has fewer weeks behind it has none.
function average(index: number, weeks: number): number | null {
  const span = CLOSED.slice(index - weeks + 1, index + 1);
  return index < weeks - 1 ? null : Math.round((span.reduce((sum, count) => sum + count, 0) / weeks) * 10) / 10;
}

// The last weeks, each with its count and the rolling average over that many weeks.
const rows = (last: number, weeks: number): { label: string; values: { closed: number; average: number | null } }[] =>
  WEEKS.map((label, i) => ({ label, values: { closed: CLOSED.at(i) ?? 0, average: average(i, weeks) } })).slice(-last);

const series = (weeks: number): { key: string; label: string; type: string }[] => [
  { key: 'closed', label: 'Tickets closed', type: 'bar' },
  { key: 'average', label: `${String(weeks)}-week average`, type: 'line' },
];

export const example: Example = {
  title: 'Throughput',
  group: 'Charts',
  description:
    'How much work a team finishes each week, with a rolling average that smooths the weeks out. It is a `combo-chart` with two series: the weekly count as bars, and the average as a line. A few lines of code compute the average before the chart gets its data.',
  samples: [
    {
      name: 'Fourteen weeks, 4-week average',
      tag: 'cf-combo-chart',
      settings: {
        label: 'Tickets closed each week, July to October 2026',
        categoryLabel: 'Week of',
        series: series(4),
        data: rows(14, 4),
        annotations: [{ label: 'Sep 7', series: 'closed', text: 'Labor Day week' }],
        summary: 'The team closed 17 tickets in the week of October 26, its highest week.',
      },
      html: '',
    },
    {
      name: 'Eight weeks, 2-week average, small',
      tag: 'cf-combo-chart',
      settings: {
        label: 'Tickets closed each week, September and October 2026',
        size: 'sm',
        categoryLabel: 'Week of',
        series: series(2),
        data: rows(8, 2),
        summary: 'The 2-week average rose from 10.5 to 15.5 tickets.',
      },
      html: '',
    },
    {
      name: 'Six weeks, 3-week average, large',
      tag: 'cf-combo-chart',
      settings: {
        label: 'Tickets closed each week, from September 21, 2026',
        size: 'lg',
        categoryLabel: 'Week of',
        series: series(3),
        data: rows(6, 3),
        summary: 'The team closed between 9 and 17 tickets a week.',
      },
      html: '',
    },
  ],
};
