import type { Sample } from '../../../../spec-support/sample.ts';

// Open findings against monthly spend for projects, October 2026.
const ENVS = ['dev', 'test', 'prod'] as const;
const FACTOR = { dev: 0.45, test: 0.8, prod: 1.6 } as const;
const BASES: Record<string, number[]> = {
  storefront: [5200, 3100, 6400],
  records: [4100, 2800, 5900],
  billing: [3300, 1900, 7100],
  platform: [2400, 1500, 4300],
  support: [1400, 900, 2600],
};
const BONUS: Record<string, number> = { dev: 3, test: 0, prod: -1 };
const build = (keys: string[]): { id: string; label: string; x: number; y: number; group: string }[] =>
  keys.flatMap((group, g) =>
    (BASES[group] ?? []).flatMap((base, p) =>
      ENVS.map((env, e) => {
        const x = Math.round((base * FACTOR[env]) / 10) * 10;
        const y = Math.max(1, Math.round(x / 380 + (BONUS[env] ?? 0) + ((g + p + e) % 4) * 2 - 2));
        const label = `${group}-app${p + 1}-${env}`;
        return { id: label, label, x, y, group };
      }),
    ),
  );
const GROUPS = [
  { key: 'storefront', label: 'Storefront' },
  { key: 'records', label: 'Records team' },
  { key: 'billing', label: 'Billing' },
];
const THREE = build(['storefront', 'records', 'billing']);
const TWO = build(['storefront', 'billing']);
const FIVE = build(['storefront', 'records', 'billing', 'platform', 'support']);
const FIVE_GROUPS = [...GROUPS, { key: 'platform', label: 'Platform' }, { key: 'support', label: 'Support' }];
const AXES = { xLabel: 'Monthly spend', xFormat: 'currency', yLabel: 'Open findings', nameLabel: 'Project', groupLabel: 'Team' };

export const samples: readonly Sample[] = [
  {
    name: 'Three teams with a limit and a note',
    tag: 'cf-scatter-plot',
    settings: {
      ...AXES,
      label: 'Open findings and monthly spend by project, October 2026',
      groups: GROUPS,
      data: THREE,
      references: [{ axis: 'y', value: 25, label: 'Finding limit, 25', variant: 'threshold' }],
      annotations: THREE.slice(0, 1).map((point) => ({ id: point.id, text: `${point.label}: ${point.y} findings` })),
      summary: 'Projects with more spend tend to have more open findings.',
    },
    html: '',
  },
  {
    name: 'Two teams, small, with a legend that switches groups',
    tag: 'cf-scatter-plot',
    settings: {
      ...AXES,
      label: 'Open findings and monthly spend by project, October 2026',
      size: 'sm',
      interactiveLegend: true,
      groups: GROUPS.slice(0, 2).map((g, i) => (i === 1 ? { key: 'billing', label: 'Billing' } : g)),
      data: TWO,
      summary: 'In both teams, projects with more spend have more open findings.',
    },
    html: '',
  },
  {
    name: 'Five teams, large, extra teams grouped as Other',
    tag: 'cf-scatter-plot',
    settings: {
      ...AXES,
      label: 'Open findings and monthly spend by project, October 2026',
      size: 'lg',
      groups: FIVE_GROUPS,
      data: FIVE,
      references: [{ axis: 'x', value: 5000, label: 'Spend target, $5,000', variant: 'target' }],
      summary: 'The three largest teams are shown by name. The other two are grouped as Other.',
    },
    html: '',
  },
];
