import type { Sample } from '../../../../spec-support/sample.ts';

const WAVE = [0, 3, -2, 5, 1, -4, 2, -1, 4, -3];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'].map((m, i) => ({
  key: `2026-${String(i + 1).padStart(2, '0')}`,
  label: `${m} 2026`,
  short: m,
}));
const PROJECTS = [
  { label: 'Storefront', base: 62000, growth: 0.032 },
  { label: 'Records team', base: 54000, growth: 0.041 },
  { label: 'Booking', base: 41000, growth: 0.028 },
  { label: 'Orders', base: 36000, growth: 0.05 },
  { label: 'Search', base: 29000, growth: 0.022 },
  { label: 'Platform', base: 22000, growth: 0.018 },
  { label: 'Archive', base: 18000, growth: 0.036 },
].map((p, n) => ({ ...p, shift: n * 3 }));
const rowsOf = (projects: typeof PROJECTS, months: typeof MONTHS, valueOf: (project: (typeof PROJECTS)[number], month: number) => number) =>
  projects.map((p) => ({ label: p.label, values: Object.fromEntries(months.map((m, i) => [m.key, valueOf(p, i)])) }));
const SPEND = rowsOf(
  PROJECTS,
  MONTHS,
  (p, i) => Math.round((p.base * (1 + p.growth * i) * (1 + (WAVE.at((i + p.shift) % WAVE.length) ?? 0) / 100)) / 10) * 10,
);
const FINDINGS = rowsOf(PROJECTS.slice(0, 5), MONTHS.slice(4), (p, i) => {
  const n = p.shift / 3;
  return Math.max(2, Math.round(40 - n * 5 - i * (2 + (n % 3)) + (WAVE.at((i + p.shift) % WAVE.length) ?? 0) * 2));
});
// October has no value yet, and Orders starts in April.
const UNBILLED = SPEND.slice(0, 4).map(({ label, values }) => ({
  label,
  values: Object.fromEntries(Object.entries(values).filter(([month]) => month !== '2026-10' && (label !== 'Orders' || month >= '2026-04'))),
}));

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
      series: MONTHS,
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
      series: MONTHS.slice(4),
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
      series: MONTHS,
      data: UNBILLED,
      summary: 'Orders has no spend before April. October is not billed yet.',
    },
    html: '',
  },
];
