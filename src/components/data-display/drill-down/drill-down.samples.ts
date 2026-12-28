import type { Sample } from '../../../../spec-support/sample.ts';

const FILTERS = [
  { value: 'all', label: 'All environments', text: 'all environments' },
  { value: 'production', label: 'Production', text: 'production alone' },
];

const figures = (...rows: readonly (readonly [string, string, string?])[]): string =>
  rows.map(([label, value, href]) => `<cf-stat-block label="${label}" value="${value}"${href ? ` href="${href}"` : ''}></cf-stat-block>`).join('');

const block = (level: string, title: string, content: string, filter = ''): string =>
  `<div data-level="${level}" data-title="${title}"${filter ? ` data-filter="${filter}"` : ''}>${content}</div>`;

const RECORDS = figures(['Storefront', '$12,480', '#storefront'], ['Reports', '$1,920', '#reports']);
const LEVELS = [
  block(
    'teams',
    'Spend by team',
    figures(['Records team', '$14,400', '#records'], ['Data team', '$8,340', '#data'], ['Finance team', '$2,115', '#finance']),
  ),
  block('records', 'Records team', RECORDS),
  block('data', 'Data team', figures(['Warehouse', '$6,210'], ['Pipelines', '$2,130'])),
  block('finance', 'Finance team', figures(['Billing', '$2,115'])),
  block('storefront', 'Storefront', figures(['Compute', '$7,900'], ['Storage', '$3,100'], ['Network', '$1,480'])),
  block('reports', 'Reports', figures(['Compute', '$1,300'], ['Storage', '$620'])),
].join('');

export const samples: readonly Sample[] = [
  {
    name: 'From teams to services: select a name',
    tag: 'cf-drill-down',
    settings: { eyebrow: 'Spend', period: 'November 2026' },
    html: LEVELS,
  },
  {
    name: 'With a filter that every level keeps',
    tag: 'cf-drill-down',
    settings: { headingLevel: 2, period: 'November 2026', filters: FILTERS, filter: 'all', filterLabel: 'Environment' },
    html: [
      block('projects', 'Spend by project', figures(['Storefront', '$12,480', '#storefront'], ['Reports', '$1,920', '#reports']), 'all'),
      block('projects', 'Spend by project', figures(['Storefront', '$9,300', '#storefront'], ['Reports', '$1,100', '#reports']), 'production'),
      block('storefront', 'Storefront', figures(['Compute', '$7,900'], ['Storage', '$3,100'], ['Network', '$1,480']), 'all'),
      block('storefront', 'Storefront', figures(['Compute', '$6,000'], ['Storage', '$2,200'], ['Network', '$1,100']), 'production'),
      block('reports', 'Reports', figures(['Compute', '$1,300'], ['Storage', '$620']), 'all'),
      block('reports', 'Reports', figures(['Compute', '$760'], ['Storage', '$340']), 'production'),
    ].join(''),
  },
  {
    name: 'Opened two levels deep, with a filter that is stated and not changed',
    tag: 'cf-drill-down',
    settings: {
      heading: 'Storefront',
      level: 'storefront',
      period: 'November 2026',
      filters: FILTERS,
      filter: 'all',
      fixedFilter: true,
      trail: [
        { id: 'teams', title: 'Spend by team', filter: 'all' },
        { id: 'records', title: 'Records team', filter: 'all' },
      ],
    },
    html: LEVELS,
  },
];
