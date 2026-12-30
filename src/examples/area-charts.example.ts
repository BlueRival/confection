import type { Example } from '../../spec-support/sample.ts';

const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const day = (n: number): string => `2026-10-${String(n).padStart(2, '0')}`;
const SPEND = Array.from({ length: 30 }, (_, i) => ({
  label: day(i + 1),
  values: { spend: Math.round(2230 + 6 * i + (WAVE.at(i % WAVE.length) ?? 0) * 2) },
}));
const SERVICES = [
  { key: 'compute', label: 'Compute' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'storage', label: 'Storage' },
  { key: 'network', label: 'Networking' },
];
const BY_SERVICE = Array.from({ length: 30 }, (_, i) => ({
  label: day(i + 1),
  values: {
    compute: Math.round(980 + 7 * i + (WAVE.at(i % WAVE.length) ?? 0)),
    analytics: Math.round(360 + 5 * i + (WAVE.at((i + 9) % WAVE.length) ?? 0) / 2),
    storage: Math.round(340 + 2 * i + (WAVE.at((i + 4) % WAVE.length) ?? 0) / 3),
    network: Math.round(190 + (WAVE.at((i + 7) % WAVE.length) ?? 0) / 4),
  },
}));
const GAP = Array.from({ length: 12 }, (_, i) => ({
  label: day(i + 1),
  values: { compute: 1000 + 12 * i, analytics: i === 5 ? null : 380 + 6 * i, storage: 340 + 2 * i },
}));

export const example: Example = {
  title: 'Area charts',
  group: 'Charts',
  description:
    'A filled area to show how much there is over time, and how it splits into parts. It is a `chart` with `type="area"`. With `stacked` the areas stand on each other as bands, each with its name at the end, and the tooltip shows the total.',
  samples: [
    {
      name: 'One series with a budget line and a note, small',
      tag: 'cf-chart',
      settings: {
        type: 'area',
        label: 'Daily spend, October 2026',
        format: 'currency',
        series: [{ key: 'spend', label: 'Storefront', color: 1 }],
        data: SPEND,
        size: 'sm',
        annotations: [{ at: day(20), series: 'spend', text: 'Autumn sale' }],
        references: [{ value: 2600, label: 'Daily budget' }],
        summary: 'Storefront spent between $2,166 and $2,480 a day and stayed under the $2,600 daily budget.',
      },
      html: '',
    },
    {
      name: 'Stacked: daily spend by service',
      tag: 'cf-chart',
      settings: {
        type: 'area',
        stacked: true,
        label: 'Daily spend by service, October 2026',
        format: 'currency',
        series: SERVICES,
        data: BY_SERVICE,
        summary: 'Compute is the largest service every day and total spend rises through October.',
      },
      html: '',
    },
    {
      name: 'Stacked, with a missing value and a budget line, large',
      tag: 'cf-chart',
      settings: {
        type: 'area',
        stacked: true,
        label: 'Daily spend by service, October 2026',
        format: 'currency',
        size: 'lg',
        series: SERVICES.slice(0, 3),
        data: GAP,
        references: [{ value: 2200, label: 'Daily budget' }],
        summary: 'No day passed the daily budget of $2,200. Analytics has no value on October 6.',
      },
      html: '',
    },
  ],
};
