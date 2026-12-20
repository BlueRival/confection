import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const COLUMNS: SampleValue = [
  { key: 'name', label: 'Project', sortable: true },
  { key: 'owner', label: 'Owner', sortable: true },
  { key: 'region', label: 'Region' },
  { key: 'cost', label: 'Monthly cost', numeric: true, align: 'end' },
];

const ROWS: SampleValue = [
  { id: 'p1', name: 'storefront-prod', owner: 'Records team', region: 'us-east', cost: '$12,480' },
  { id: 'p2', name: 'storefront-test', owner: 'Records team', region: 'us-east', cost: '$1,920' },
  { id: 'p3', name: 'analytics-prod', owner: 'Data team', region: 'eu-west', cost: '$8,340' },
  { id: 'p4', name: 'billing-export', owner: 'Finance team', region: 'us-central', cost: '$2,115' },
  { id: 'p5', name: 'audit-archive', owner: 'Security team', region: 'eu-west', cost: '$960' },
];

const DETAIL = '<p slot="detail-p2">A copy of storefront-prod for trying changes. Its data is replaced every night.</p>';

export const samples: readonly Sample[] = [
  {
    name: 'Nothing selected',
    tag: 'cf-selectable-table',
    settings: { columns: COLUMNS, rows: ROWS, caption: 'Projects', itemName: 'projects' },
    html: '',
  },
  {
    name: 'Two rows selected with an action',
    tag: 'cf-selectable-table',
    settings: { columns: COLUMNS, rows: ROWS, caption: 'Projects', itemName: 'projects', selectedIds: ['p1', 'p3'] },
    html: '<cf-button slot="bulk-actions" variant="secondary" size="sm">Archive</cf-button>',
  },
  {
    name: 'Compact and striped, with a row open',
    tag: 'cf-selectable-table',
    settings: {
      columns: COLUMNS,
      rows: ROWS,
      caption: 'Projects',
      itemName: 'projects',
      density: 'compact',
      striped: true,
      selectedIds: ['p5'],
      expandable: true,
      openIds: ['p2'],
    },
    html: DETAIL,
  },
];
