import type { Sample } from '../../../../spec-support/sample.ts';

const WAVE = [0, 38, -22, 61, 14, -47, 29, -8, 52, -31, 17, 44, -19, 6];
const BACKUP = Array.from({ length: 30 }, (_, i) =>
  Math.min(99.5, Math.round((71 + 0.95 * i + (WAVE.at((i + 2) % WAVE.length) ?? 0) / 12) * 10) / 10),
);
const PATCHED = Array.from({ length: 30 }, (_, i) => Math.round((41 + 1.7 * i + (WAVE.at((i + 5) % WAVE.length) ?? 0) / 12) * 10) / 10);
const MFA = Array.from({ length: 30 }, (_, i) => Math.round((55 + 1.3 * i + (WAVE.at((i + 8) % WAVE.length) ?? 0) / 12) * 10) / 10);

export const samples: readonly Sample[] = [
  {
    name: 'Backup success with a target',
    tag: 'cf-percent-sparkline',
    settings: { label: 'Backup success, last 30 days', target: 98, data: BACKUP },
    html: '',
  },
  {
    name: 'Patched servers as an area, large',
    tag: 'cf-percent-sparkline',
    settings: { label: 'Patched servers, last 30 days', target: 90, size: 'lg', area: true, color: 2, data: PATCHED },
    html: '',
  },
  {
    name: 'MFA sign-ins, decorative',
    tag: 'cf-percent-sparkline',
    settings: { label: 'MFA sign-ins, last 30 days', target: 95, color: 3, decorative: true, data: MFA },
    html: '',
  },
];
