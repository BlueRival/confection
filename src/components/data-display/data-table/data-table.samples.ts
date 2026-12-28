import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const COLUMNS: SampleValue = [
  { key: 'name', label: 'Project', sortable: true },
  { key: 'owner', label: 'Owner', sortable: true },
  { key: 'region', label: 'Region' },
  { key: 'cost', label: 'Monthly cost', sortable: true, numeric: true, align: 'end' },
];

const ROWS: SampleValue = [
  { id: 'p1', name: 'storefront-prod', owner: 'Records team', region: 'us-east', cost: '$12,480' },
  { id: 'p2', name: 'storefront-test', owner: 'Records team', region: 'us-east', cost: '$1,920' },
  { id: 'p3', name: 'analytics-prod', owner: 'Data team', region: 'eu-west', cost: '$8,340' },
  { id: 'p4', name: 'billing-export', owner: 'Finance team', region: 'us-central', cost: '$2,115' },
  { id: 'p5', name: 'audit-archive', owner: 'Security team', region: 'eu-west', cost: '$960' },
];

const DETAIL = '<p slot="detail-p3">Runs the weekly reports. The last run ended on October 22, 2026 with no errors.</p>';

export const samples: readonly Sample[] = [
  {
    name: 'Sortable columns, with a row open',
    tag: 'cf-data-table',
    settings: { columns: COLUMNS, rows: ROWS, caption: 'Projects', sortKey: 'name', sortDirection: 'ascending', expandable: true, openIds: ['p3'] },
    html: DETAIL,
  },
  {
    name: 'Compact, striped, with selected rows',
    tag: 'cf-data-table',
    settings: {
      columns: COLUMNS,
      rows: ROWS,
      caption: 'Projects',
      selectable: true,
      selectedIds: ['p1', 'p3'],
      itemName: 'projects',
      striped: true,
      density: 'compact',
    },
    html: '<cf-button slot="bulk-actions" variant="secondary" size="sm">Archive</cf-button><span slot="toolbar">Showing 5 projects</span><span slot="footer">Page 1 of 1</span>',
  },
  {
    name: 'No rows',
    tag: 'cf-data-table',
    settings: { columns: COLUMNS, rows: [], caption: 'Projects', emptyMessage: 'No projects match the filter.' },
    html: '',
  },
];
