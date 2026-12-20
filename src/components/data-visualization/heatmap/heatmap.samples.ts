import type { Sample } from '../../../../spec-support/sample.ts';

const WAVE = [0, 3, -2, 5, 1, -4, 2, -1, 4, -3];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map((m, i) => ({
  key: `2026-${String(i + 1).padStart(2, '0')}`,
  label: `${m} 2026`,
  short: m,
}));
const PROJECTS = [
  { key: 'storefront', label: 'Storefront', base: 62000, growth: 0.032 },
  { key: 'records', label: 'Records team', base: 54000, growth: 0.041 },
  { key: 'booking', label: 'Booking', base: 41000, growth: 0.028 },
  { key: 'orders', label: 'Orders', base: 36000, growth: 0.05 },
  { key: 'search', label: 'Search', base: 29000, growth: 0.022 },
  { key: 'platform', label: 'Platform', base: 22000, growth: 0.018 },
  { key: 'archive', label: 'Archive', base: 18000, growth: 0.036 },
].map((p, n) => ({ ...p, shift: n * 3 }));
const lines = (list: typeof PROJECTS) => list.map(({ key, label }) => ({ key, label }));
const SPEND = PROJECTS.flatMap((p) =>
  MONTHS.map((m, i) => ({
    row: p.key,
    column: m.key,
    value: Math.round((p.base * (1 + p.growth * i) * (1 + (WAVE.at((i + p.shift) % WAVE.length) ?? 0) / 100)) / 10) * 10,
  })),
);
const FINDINGS = PROJECTS.slice(0, 5).flatMap((p, n) =>
  MONTHS.slice(4).map((m, i) => ({
    row: p.key,
    column: m.key,
    value: Math.max(2, Math.round(40 - n * 5 - i * (2 + (n % 3)) + (WAVE.at((i + p.shift) % WAVE.length) ?? 0) * 2)),
  })),
);
const UNBILLED = SPEND.filter(
  (d) =>
    PROJECTS.slice(0, 4).some((p) => p.key === d.row) &&
    !(d.row === 'orders' && ['2026-01', '2026-02', '2026-03'].includes(d.column)) &&
    d.column !== '2026-10',
);

export const samples: readonly Sample[] = [
  {
    name: 'Spend by project and month',
    tag: 'cf-heatmap',
    settings: {
      label: 'Cloud spend by project and month, 2026',
      format: 'currency',
      scale: 'blue',
      valueLabel: 'Spend',
      rowLabel: 'Project',
      rows: lines(PROJECTS),
      columns: MONTHS,
      data: SPEND,
      summary: 'Spend grows in every project through the year. Storefront and Records team spend the most.',
    },
    html: '',
  },
  {
    name: 'Open findings, red scale, small',
    tag: 'cf-heatmap',
    settings: {
      label: 'Open findings by project and month, 2026',
      format: 'number',
      scale: 'red',
      size: 'sm',
      valueLabel: 'Open findings',
      rowLabel: 'Project',
      rows: lines(PROJECTS.slice(0, 5)),
      columns: MONTHS.slice(4),
      data: FINDINGS,
      summary: 'Open findings fall from May to October in every project.',
    },
    html: '',
  },
  {
    name: 'Months not yet billed',
    tag: 'cf-heatmap',
    settings: {
      label: 'Cloud spend by project and month, 2026',
      format: 'currency',
      scale: 'cyan',
      valueLabel: 'Spend',
      rowLabel: 'Project',
      rows: lines(PROJECTS.slice(0, 4)),
      columns: MONTHS,
      data: UNBILLED,
      summary: 'Orders has no spend before April. October is not billed yet.',
    },
    html: '',
  },
];
