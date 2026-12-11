import type { Sample } from '../../../../spec-support/sample.ts';

const ROW = (project: string, team: string, env: string, cost: string): string => `<tr><td><a href="#${project}">${project}</a></td><td>${team}</td><td>${env}</td><td>${cost}</td></tr>`;
const TABLE = `<table><caption>Projects</caption><thead><tr><th scope="col">Project</th><th scope="col">Team</th><th scope="col">Environment</th><th scope="col">Monthly cost</th></tr></thead><tbody>${[
  ROW('records-storefront-prod', 'Records team', 'Production', '$48,200'),
  ROW('records-storefront-test', 'Records team', 'Test', '$6,120'),
  ROW('records-refund-status-dev', 'Records team', 'Development', '$3,260'),
  ROW('billing-orders-api-prod', 'Billing team', 'Production', '$27,980'),
  ROW('billing-orders-api-dev', 'Billing team', 'Development', '$1,910'),
  ROW('shared-log-pipeline-prod', 'Platform team', 'Production', '$14,370'),
].join('')}</tbody></table>`;
const ACTIONS = '<bx-button slot="actions" icon-start="plus">Request a project</bx-button><bx-button slot="actions" variant="secondary" icon-start="download">Export CSV</bx-button>';
const FILTERS = '<bx-text-input slot="filters" label="Project name" type="search" placeholder="Search by project name"></bx-text-input><bx-select slot="filters" label="Environment"></bx-select><bx-button slot="filters" variant="tertiary">Clear filters</bx-button>';

export const samples: readonly Sample[] = [
  { name: 'Actions, filters, and a table', tag: 'bx-list-page', settings: { eyebrow: 'Cloud platform', heading: 'All projects', total: 18, filtersLabel: 'Filter projects' }, html: ACTIONS + FILTERS + TABLE },
  {
    name: 'Filters match nothing',
    tag: 'bx-list-page',
    settings: { heading: 'All projects', countText: '0 of 18 projects', filtersLabel: 'Filter projects' },
    html: FILTERS + '<bx-empty-state slot="empty" bordered icon-name="search" heading="No projects match these filters">Check the spelling of the project name, or choose All environments.<bx-button slot="actions" variant="secondary">Clear filters</bx-button></bx-empty-state>',
  },
  {
    name: 'No projects yet',
    tag: 'bx-list-page',
    settings: { eyebrow: 'Cloud platform', heading: 'All projects', headingLevel: 2, total: 0 },
    html: '<bx-button slot="actions" icon-start="plus">Request a project</bx-button><bx-empty-state slot="empty" bordered icon-name="cloud" heading="You have no projects yet">A project holds the cloud resources for one workload in one environment. Request your first project.<bx-button slot="actions" icon-start="plus">Request a project</bx-button></bx-empty-state>',
  },
];
