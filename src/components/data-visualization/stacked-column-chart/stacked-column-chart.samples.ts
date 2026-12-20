import type { Sample } from '../../../../spec-support/sample.ts';

const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const day = (n: number): string => `2026-10-${String(n).padStart(2, '0')}`;
const SPEND = Array.from({ length: 14 }, (_, i) => ({
  label: day(i + 1),
  values: {
    compute: Math.round(980 + 7 * i + (WAVE.at(i % WAVE.length) ?? 0)),
    storage: Math.round(340 + 2 * i + (WAVE.at((i + 4) % WAVE.length) ?? 0) / 3),
    network: Math.round(190 + (WAVE.at((i + 7) % WAVE.length) ?? 0) / 4),
    analytics: Math.round(360 + 5 * i + (WAVE.at((i + 9) % WAVE.length) ?? 0) / 2),
  },
}));
const FINDINGS: [string, number, number, number, number][] = [
  ['Jan', 9, 31, 58, 72],
  ['Feb', 8, 29, 57, 74],
  ['Mar', 7, 27, 55, 73],
  ['Apr', 6, 25, 53, 72],
  ['May', 6, 22, 51, 71],
  ['Jun', 5, 20, 49, 70],
  ['Jul', 4, 18, 47, 69],
  ['Aug', 4, 16, 44, 68],
  ['Sep', 3, 15, 42, 67],
];
const TICKETS = ['Aug 31', 'Sep 7', 'Sep 14', 'Sep 21', 'Sep 28', 'Oct 5', 'Oct 12', 'Oct 19'].map((label, i) => ({
  label,
  values: { opened: 42 + ([0, 6, -4, 9, 3, -2, 5, 1].at(i) ?? 0), closed: 38 + ([2, 4, 1, 8, 6, 3, 7, 5].at(i) ?? 0) },
}));

export const samples: readonly Sample[] = [
  {
    name: 'Daily spend by service',
    tag: 'cf-stacked-column-chart',
    settings: {
      label: 'Daily spend by service, October 2026',
      format: 'currency',
      categoryLabel: 'Date',
      series: [
        { key: 'compute', label: 'Compute' },
        { key: 'storage', label: 'Storage' },
        { key: 'network', label: 'Networking' },
        { key: 'analytics', label: 'Analytics' },
      ],
      data: SPEND,
      summary: 'Compute is the largest part of the daily spend.',
    },
    html: '',
  },
  {
    name: 'Findings by severity, large',
    tag: 'cf-stacked-column-chart',
    settings: {
      label: 'Open findings by month',
      format: 'number',
      size: 'lg',
      categoryLabel: 'Month',
      series: [
        { key: 'critical', label: 'Critical', color: 'severity-critical' },
        { key: 'high', label: 'High', color: 'severity-high' },
        { key: 'medium', label: 'Medium', color: 'severity-medium' },
        { key: 'low', label: 'Low', color: 'severity-low' },
      ],
      data: FINDINGS.map(([label, critical, high, medium, low]) => ({ label, values: { critical, high, medium, low } })),
      summary: 'Open findings fell every month, from 170 in January to 127 in September.',
    },
    html: '',
  },
  {
    name: 'Tickets by week, largest first, small',
    tag: 'cf-stacked-column-chart',
    settings: {
      label: 'Tickets opened and closed, last 8 weeks',
      format: 'number',
      size: 'sm',
      sort: 'total',
      categoryLabel: 'Week',
      series: [
        { key: 'opened', label: 'Opened' },
        { key: 'closed', label: 'Closed' },
      ],
      data: TICKETS,
      summary: 'The team closed nearly as many tickets as were opened each week.',
    },
    html: '',
  },
];
