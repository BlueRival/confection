import type { Sample } from '../../../../spec-support/sample.ts';

const SCORES: [string, number, number][] = [
  ['Identity and access', 86, 72],
  ['Network security', 78, 81],
  ['Data protection', 91, 64],
  ['Logging and monitoring', 69, 77],
  ['Policy compliance', 82, 58],
];
const TWO = SCORES.map(([label, storefront, billing]) => ({ label, values: { storefront, billing } }));
const ONE = SCORES.map(([label, storefront]) => ({ label, values: { storefront } }));
const SIX = ['Identity', 'Network', 'Data', 'Logging', 'Compliance', 'Backup'].map((label, i) => ({ label, values: { score: 58 + i * 6 } }));

export const samples: readonly Sample[] = [
  {
    name: 'Two teams across five domains',
    tag: 'cf-radar-chart',
    settings: {
      label: 'Security posture score by domain, October 2026',
      max: 100,
      categoryLabel: 'Domain',
      series: [
        { key: 'storefront', label: 'Storefront' },
        { key: 'billing', label: 'Billing' },
      ],
      data: TWO,
      summary: 'Storefront scores higher on 3 of 5 domains. Billing leads on network security and logging.',
    },
    html: '',
  },
  {
    name: 'One team, small',
    tag: 'cf-radar-chart',
    settings: {
      label: 'Security posture score by domain, October 2026',
      size: 'sm',
      max: 100,
      categoryLabel: 'Domain',
      series: [{ key: 'storefront', label: 'Storefront' }],
      data: ONE,
      summary: 'Storefront scores lowest on logging and monitoring, 69 out of 100.',
    },
    html: '',
  },
  {
    name: 'Six domains, large',
    tag: 'cf-radar-chart',
    settings: {
      label: 'Control score by domain, October 2026',
      size: 'lg',
      max: 100,
      categoryLabel: 'Domain',
      series: [{ key: 'score', label: 'Score' }],
      data: SIX,
      summary: 'Scores rise from 58 for identity to 88 for backup.',
    },
    html: '',
  },
];
