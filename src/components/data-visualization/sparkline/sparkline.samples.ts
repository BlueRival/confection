import type { Sample } from '../../../../spec-support/sample.ts';

const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const SPEND = Array.from({ length: 30 }, (_, i) => Math.round(1210 + 26 * i + (WAVE.at(i % WAVE.length) ?? 0)));
const FINDINGS = Array.from({ length: 30 }, (_, i) => Math.round(88 - 1.3 * i + (WAVE.at((i + 3) % WAVE.length) ?? 0) / 6));
const BACKUP = Array.from({ length: 30 }, (_, i) =>
  Math.min(99.5, Math.round((71 + 0.95 * i + (WAVE.at((i + 2) % WAVE.length) ?? 0) / 12) * 10) / 10),
);

export const samples: readonly Sample[] = [
  { name: 'Spend as a line', tag: 'cf-sparkline', settings: { label: 'Spend, last 30 days', format: 'currency', color: 1, data: SPEND }, html: '' },
  {
    name: 'Open findings as an area',
    tag: 'cf-sparkline',
    settings: { label: 'Open findings, last 30 days', format: 'number', color: 2, area: true, data: FINDINGS },
    html: '',
  },
  {
    name: 'Percent sparkline: backup success on a scale from 0 to 100, with a target and a gap, large',
    tag: 'cf-sparkline',
    settings: {
      label: 'Backup success, last 30 days',
      format: 'percent',
      size: 'lg',
      min: 0,
      max: 100,
      target: 90,
      color: 3,
      data: BACKUP.map((v, i) => (i >= 12 && i <= 14 ? null : v)),
    },
    html: '',
  },
];
