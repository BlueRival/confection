import type { Sample } from '../../../../spec-support/sample.ts';

const FILTERS = [
  { value: 'all', label: 'All teams', text: 'all teams' },
  { value: 'records', label: 'Records team', text: 'the Records team' },
  { value: 'data', label: 'Data team', text: 'the Data team' },
  { value: 'finance', label: 'Finance team', text: 'the Finance team' },
];

const blocks = (...rows: readonly (readonly [string, string, string])[]): string =>
  rows.map(([label, value, href]) => `<cf-stat-block label="${label}" value="${value}" href="${href}"></cf-stat-block>`).join('');

export const samples: readonly Sample[] = [
  {
    name: 'Top level with links to the next level',
    tag: 'cf-drill-down',
    settings: { eyebrow: 'Spend', heading: 'Spend by team', period: 'November 2026', level: 'teams', filters: FILTERS, filter: 'all' },
    html: blocks(['Records team', '$14,400', '#records'], ['Data team', '$8,340', '#data'], ['Finance team', '$2,115', '#finance']),
  },
  {
    name: 'Second level with a trail',
    tag: 'cf-drill-down',
    settings: {
      eyebrow: 'Spend',
      heading: 'Records team',
      headingLevel: 2,
      period: 'November 2026',
      level: 'records',
      filters: FILTERS,
      filter: 'records',
      trail: [{ id: 'teams', title: 'Spend by team' }],
    },
    html: blocks(['storefront-prod', '$12,480', '#storefront-prod'], ['storefront-test', '$1,920', '#storefront-test']),
  },
  {
    name: 'Fixed filter, two levels deep',
    tag: 'cf-drill-down',
    settings: {
      heading: 'storefront-prod',
      period: 'November 2026',
      level: 'storefront-prod',
      filters: FILTERS,
      filter: 'records',
      fixedFilter: true,
      filterLabel: 'Team',
      trail: [
        { id: 'teams', title: 'Spend by team' },
        { id: 'records', title: 'Records team' },
      ],
    },
    html: blocks(['Compute', '$7,900', '#compute'], ['Storage', '$3,100', '#storage'], ['Network', '$1,480', '#network']),
  },
];
