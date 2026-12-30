import type { Example } from '../../spec-support/sample.ts';

const COLUMNS = [
  { key: 'project', label: 'Project', sortable: true },
  { key: 'team', label: 'Team', sortable: true },
  { key: 'environment', label: 'Environment', sortable: true },
  { key: 'cost', label: 'Monthly cost', sortable: true, numeric: true },
];
const ROWS = [
  { id: 'p1', project: 'records-storefront-prod', team: 'Records team', environment: 'Production', cost: '$48,200' },
  { id: 'p2', project: 'records-storefront-test', team: 'Records team', environment: 'Test', cost: '$6,120' },
  { id: 'p3', project: 'records-refund-status-dev', team: 'Records team', environment: 'Development', cost: '$3,260' },
  { id: 'p4', project: 'billing-orders-api-prod', team: 'Billing team', environment: 'Production', cost: '$27,980' },
  { id: 'p5', project: 'billing-orders-api-dev', team: 'Billing team', environment: 'Development', cost: '$1,910' },
  { id: 'p6', project: 'shared-log-pipeline-prod', team: 'Platform team', environment: 'Production', cost: '$14,370' },
];
const ENVIRONMENTS = [
  { value: '', label: 'All environments' },
  { value: 'Production', label: 'Production' },
  { value: 'Test', label: 'Test' },
  { value: 'Development', label: 'Development' },
];
const filters = (attributes: string, name: string): string => `<cf-filter-bar noun="projects" ${attributes}>
    <cf-text-input slot="search" name="q" type="search" label="Search projects"></cf-text-input>
    <cf-select data-inner="${name}" name="environment" label="Environment"></cf-select>
  </cf-filter-bar>`;
const header = (heading: string, actions: string): string => `<header class="cf-cluster cf-cluster--between">
    <div class="cf-stack cf-stack--tight"><p class="cf-eyebrow-label">Cloud platform</p><h1 class="cf-page-title">${heading}</h1></div>
    <div class="cf-cluster">${actions}</div>
  </header>`;
const REQUEST = '<cf-button icon-start="plus">Request a project</cf-button>';

export const example: Example = {
  title: 'List page',
  group: 'Pages',
  description:
    'A set of records that the reader filters, sorts and pages through. The top is a `cluster` with the `page-title`, which carries the count, and the actions of the page: one primary `button`, then secondary ones. A `filter-bar` holds a search field and the filters, shows what is filtered now with the count, and filters the `data-table` under it by itself. The `footer` slot of the table holds a `pagination`. When the filters leave no record, or there are no records yet, an `empty-state` takes the place of the table and offers the way on.',
  samples: [
    {
      name: 'Actions, filters and a table',
      html: `<div class="cf-stack">
  ${header('All projects (18)', `${REQUEST}<cf-button variant="secondary" icon-start="download">Export CSV</cf-button>`)}
  ${filters('table="#list-page-projects"', 'every-environment')}
  <cf-data-table id="list-page-projects" data-inner="projects" caption="Projects" hide-caption sort-key="project" sort-direction="ascending">
    <cf-pagination slot="footer" total-pages="3" noun="projects"></cf-pagination>
  </cf-data-table>
</div>`,
      inner: { projects: { columns: COLUMNS, rows: ROWS }, 'every-environment': { options: ENVIRONMENTS, value: '' } },
    },
    {
      name: 'The filters match nothing',
      html: `<div class="cf-stack">
  ${header('All projects (18)', REQUEST)}
  ${filters('count="0" total="18"', 'test-environment')}
  <cf-empty-state kind="no-results" bordered heading="No projects match these filters">Check the spelling of the project name, or choose All environments.</cf-empty-state>
</div>`,
      inner: { 'test-environment': { options: ENVIRONMENTS, value: 'Test' } },
    },
    {
      name: 'No records yet',
      html: `<div class="cf-stack">
  ${header('All projects (0)', REQUEST)}
  <cf-empty-state bordered icon-name="cloud" heading="You have no projects yet">A project holds the cloud resources for one workload in one environment. Request your first project.<cf-button slot="actions" icon-start="plus">Request a project</cf-button></cf-empty-state>
</div>`,
    },
  ],
};
