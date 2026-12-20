import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const TEAMS: SampleValue = [
  { value: '', label: 'All teams' },
  { value: 'records', label: 'Records team' },
  { value: 'billing', label: 'Billing team' },
  { value: 'platform', label: 'Platform team' },
];
const ENVIRONMENTS: SampleValue = [
  { value: '', label: 'All environments' },
  { value: 'production', label: 'Production' },
  { value: 'test', label: 'Test' },
  { value: 'development', label: 'Development' },
];
const COLUMNS: SampleValue = [
  { key: 'project', label: 'Project', sortable: true },
  { key: 'team', label: 'Team', sortable: true },
  { key: 'environment', label: 'Environment', sortable: true },
  { key: 'cost', label: 'Monthly cost', sortable: true, numeric: true },
];
const ROWS: SampleValue = [
  { id: 'r1', project: 'records-storefront-prod', team: 'Records team', environment: 'Production', cost: '$48,200' },
  { id: 'r2', project: 'records-storefront-test', team: 'Records team', environment: 'Test', cost: '$6,120' },
  { id: 'r3', project: 'billing-orders-api-prod', team: 'Billing team', environment: 'Production', cost: '$27,980' },
  { id: 'r4', project: 'platform-log-pipeline-prod', team: 'Platform team', environment: 'Production', cost: '$14,370' },
];
const FILTERS =
  '<cf-select slot="filters" data-inner="team" label="Team"></cf-select><cf-select slot="filters" data-inner="environment" label="Environment"></cf-select>';
const TABLE = '<cf-data-table data-inner="projects" caption="Projects" hide-caption></cf-data-table>';
const inner = (team: string, environment: string, rows: SampleValue) => ({
  team: { options: TEAMS, value: team },
  environment: { options: ENVIRONMENTS, value: environment },
  projects: { columns: COLUMNS, rows },
});

export const samples: readonly Sample[] = [
  {
    name: 'Search and filters',
    tag: 'cf-filtering-and-search',
    settings: { searchLabel: 'Search projects', searchPlaceholder: 'Project name', countText: '4 projects' },
    html: FILTERS + TABLE,
    inner: inner('', '', ROWS),
  },
  {
    name: 'With applied filters',
    tag: 'cf-filtering-and-search',
    settings: {
      q: 'storefront',
      searchLabel: 'Search projects',
      countText: '2 projects',
      applied: [
        { key: 'team', label: 'Team: Records team' },
        { key: 'environment', label: 'Environment: Production' },
      ],
    },
    html: FILTERS + TABLE,
    inner: inner('records', 'production', ROWS.slice(0, 1)),
  },
  {
    name: 'Filter panel open',
    tag: 'cf-filtering-and-search',
    settings: { open: true, doneLabel: 'Show results', searchLabel: 'Search projects', countText: '4 projects' },
    html: FILTERS + TABLE,
    inner: inner('', '', ROWS),
  },
];
