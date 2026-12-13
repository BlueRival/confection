import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const COLUMNS: SampleValue = [
  { key: 'project', label: 'Project', sortable: true },
  { key: 'team', label: 'Team', sortable: true },
  { key: 'environment', label: 'Environment', sortable: true },
  { key: 'cost', label: 'Monthly cost', sortable: true, numeric: true },
];
const ROWS: SampleValue = [
  { id: 'p1', project: 'records-storefront-prod', team: 'Records team', environment: 'Production', cost: '$48,200' },
  { id: 'p2', project: 'records-storefront-test', team: 'Records team', environment: 'Test', cost: '$6,120' },
  { id: 'p3', project: 'records-refund-status-dev', team: 'Records team', environment: 'Development', cost: '$3,260' },
  { id: 'p4', project: 'billing-orders-api-prod', team: 'Billing team', environment: 'Production', cost: '$27,980' },
  { id: 'p5', project: 'billing-orders-api-dev', team: 'Billing team', environment: 'Development', cost: '$1,910' },
  { id: 'p6', project: 'shared-log-pipeline-prod', team: 'Platform team', environment: 'Production', cost: '$14,370' },
];
const ENVIRONMENTS: SampleValue = [{ value: '', label: 'All environments' }, { value: 'Production', label: 'Production' }, { value: 'Test', label: 'Test' }, { value: 'Development', label: 'Development' }];
const TABLE = '<bx-data-table data-inner="projects" caption="Projects" hide-caption sort-key="project" sort-direction="ascending"></bx-data-table>';
const TABLE_INNER = { projects: { columns: COLUMNS, rows: ROWS } };
const ACTIONS = '<bx-button slot="actions" icon-start="plus">Request a project</bx-button><bx-button slot="actions" variant="secondary" icon-start="download">Export CSV</bx-button>';
const FILTERS = '<bx-text-input slot="filters" label="Project name" type="search" placeholder="Search by project name"></bx-text-input><bx-select slot="filters" data-inner="environment" label="Environment"></bx-select><bx-button slot="filters" variant="tertiary">Clear filters</bx-button>';

export const samples: readonly Sample[] = [
  { name: 'Actions, filters, and a table', tag: 'bx-list-page', settings: { eyebrow: 'Cloud platform', heading: 'All projects', total: 18, filtersLabel: 'Filter projects' }, html: ACTIONS + FILTERS + TABLE, inner: { ...TABLE_INNER, environment: { options: ENVIRONMENTS, value: '' } } },
  {
    name: 'Filters match nothing',
    tag: 'bx-list-page',
    settings: { heading: 'All projects', countText: '0 of 18 projects', filtersLabel: 'Filter projects' },
    inner: { environment: { options: ENVIRONMENTS, value: 'Test' } },
    html: FILTERS + '<bx-empty-state slot="empty" bordered icon-name="search" heading="No projects match these filters">Check the spelling of the project name, or choose All environments.<bx-button slot="actions" variant="secondary">Clear filters</bx-button></bx-empty-state>',
  },
  {
    name: 'No projects yet',
    tag: 'bx-list-page',
    settings: { eyebrow: 'Cloud platform', heading: 'All projects', headingLevel: 2, total: 0 },
    html: '<bx-button slot="actions" icon-start="plus">Request a project</bx-button><bx-empty-state slot="empty" bordered icon-name="cloud" heading="You have no projects yet">A project holds the cloud resources for one workload in one environment. Request your first project.<bx-button slot="actions" icon-start="plus">Request a project</bx-button></bx-empty-state>',
  },
];
