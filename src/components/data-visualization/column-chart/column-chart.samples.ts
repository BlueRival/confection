import type { Sample } from '../../../../spec-support/sample.ts';

const DAILY = [2840, 2910, 1620, 1580, 2980, 3040, 3010, 3120, 3090, 1710, 1650, 3180, 3260, 4860].map((value, i) => ({
  label: `2026-10-${String(i + 1).padStart(2, '0')}`,
  value,
}));
const WEEKS = (
  [
    ['Aug 3', 31],
    ['Aug 10', 27],
    ['Aug 17', 35],
    ['Aug 24', 29],
    ['Aug 31', 38],
    ['Sep 7', 33],
    ['Sep 14', 41],
    ['Sep 21', 36],
    ['Sep 28', 44],
    ['Oct 5', 39],
    ['Oct 12', 47],
    ['Oct 19', 52],
  ] as [string, number][]
).map(([label, value]) => ({ label, value }));

export const samples: readonly Sample[] = [
  {
    name: 'Daily spend with a note',
    tag: 'cf-column-chart',
    settings: {
      label: 'Daily cloud spend, October 2026',
      format: 'currency',
      data: DAILY,
      categoryLabel: 'Date',
      valueLabel: 'Spend',
      annotations: [{ label: '2026-10-14', text: 'Data backfill' }],
      summary: 'Spend dips on weekends and spiked to $4,860 on October 14.',
    },
    html: '',
  },
  {
    name: 'Weekly counts in another color',
    tag: 'cf-column-chart',
    settings: {
      label: 'Findings closed per week',
      data: WEEKS,
      color: 2,
      size: 'lg',
      categoryLabel: 'Week starting',
      valueLabel: 'Findings closed',
      summary: 'Weekly closures rose from 31 to 52.',
    },
    html: '',
  },
  {
    name: 'With a target line, small',
    tag: 'cf-column-chart',
    settings: {
      label: 'Findings closed per week',
      data: WEEKS.slice(4),
      color: 5,
      size: 'sm',
      categoryLabel: 'Week starting',
      valueLabel: 'Findings closed',
      references: [{ value: 40, label: 'Weekly target' }],
      summary: 'The team passed the target of 40 in 4 of the last 8 weeks.',
    },
    html: '',
  },
];
