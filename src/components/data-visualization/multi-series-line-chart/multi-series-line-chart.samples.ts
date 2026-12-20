import type { Sample } from '../../../../spec-support/sample.ts';

const WAVE = [0, 3, -2, 5, 1, -4, 2, -1, 4, -3, 1, 3, -2, 1];
const day = (n: number): string => `2026-10-${String(n).padStart(2, '0')}`;
const PROJECTS = [
  { key: 'records', label: 'Records team', start: 22, rise: 2.1 },
  { key: 'orders', label: 'Orders', start: 18, rise: 2.4 },
  { key: 'storefront', label: 'Storefront', start: 34, rise: 1.7 },
  { key: 'booking', label: 'Booking', start: 9, rise: 2.6 },
  { key: 'platform', label: 'Platform', start: 38, rise: 1.4 },
  { key: 'archive', label: 'Archive', start: 6, rise: 2.9 },
];
const series = (n: number) => PROJECTS.slice(0, n).map((p) => ({ key: p.key, label: p.label }));
const rows = (n: number) =>
  Array.from({ length: 30 }, (_, i) => ({
    date: day(i + 1),
    values: Object.fromEntries(
      PROJECTS.slice(0, n).map((p, k) => [
        p.key,
        Math.min(99.5, Math.round((p.start + p.rise * i + (WAVE.at((i + 3 * k) % WAVE.length) ?? 0)) * 10) / 10),
      ]),
    ),
  }));

export const samples: readonly Sample[] = [
  {
    name: 'Three projects on one chart',
    tag: 'cf-multi-series-line-chart',
    settings: {
      label: 'Servers patched, October 2026',
      format: 'percent',
      series: series(3),
      data: rows(3),
      summary: 'Storefront started highest, at 36%. Orders ended highest, at 88.6%.',
    },
    html: '',
  },
  {
    name: 'Six projects as small multiples',
    tag: 'cf-multi-series-line-chart',
    settings: {
      label: 'Servers patched, October 2026',
      format: 'percent',
      layout: 'multiples',
      size: 'sm',
      min: 0,
      max: 100,
      series: series(6),
      data: rows(6),
      summary: 'Every project gained patch coverage through October.',
    },
    html: '',
  },
  {
    name: 'Four projects, large, one chart',
    tag: 'cf-multi-series-line-chart',
    settings: {
      label: 'Servers patched, October 2026',
      format: 'percent',
      layout: 'single',
      size: 'lg',
      headingLevel: 2,
      series: series(4),
      data: rows(4),
      summary: 'Booking started lowest and rose fastest.',
    },
    html: '',
  },
];
