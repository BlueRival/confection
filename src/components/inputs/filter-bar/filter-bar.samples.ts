import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const TEAMS = [
  { value: 'records', label: 'Records team' },
  { value: 'billing', label: 'Billing team' },
  { value: 'platform', label: 'Platform team' },
  { value: 'support', label: 'Support team' },
];
const ENVIRONMENTS: SampleValue = [
  { value: '', label: 'All environments' },
  { value: 'Production', label: 'Production' },
  { value: 'Test', label: 'Test' },
  { value: 'Development', label: 'Development' },
];
const STATUSES: SampleValue = [
  { value: '', label: 'All statuses' },
  { value: 'paid', label: 'Paid' },
  { value: 'due', label: 'Due' },
  { value: 'late', label: 'Late' },
];
const search = (label: string, value = ''): string =>
  `<cf-text-input slot="search" name="q" type="search" label="${label}"${value ? ` value="${value}"` : ''}></cf-text-input>`;
const TEAM = '<cf-multiselect data-inner="team" name="team" label="Team" noun="teams" placeholder="All teams"></cf-multiselect>';
const ENVIRONMENT = '<cf-select data-inner="environment" name="environment" label="Environment"></cf-select>';
const STATUS = '<cf-select data-inner="status" name="status" label="Status"></cf-select>';

const COLUMNS: SampleValue = [
  { key: 'project', label: 'Project', sortable: true },
  { key: 'team', label: 'Team', sortable: true },
  { key: 'environment', label: 'Environment', sortable: true },
  { key: 'cost', label: 'Monthly cost', sortable: true, numeric: true },
];
const ROWS: SampleValue = [
  { id: 1, project: 'storefront-prod', team: 'Records team', environment: 'Production', cost: '$48,200' },
  { id: 2, project: 'storefront-test', team: 'Records team', environment: 'Test', cost: '$6,120' },
  { id: 3, project: 'orders-api-prod', team: 'Billing team', environment: 'Production', cost: '$27,980' },
  { id: 4, project: 'orders-api-test', team: 'Billing team', environment: 'Test', cost: '$3,450' },
  { id: 5, project: 'log-pipeline-prod', team: 'Platform team', environment: 'Production', cost: '$14,370' },
  { id: 6, project: 'help-center-dev', team: 'Support team', environment: 'Development', cost: '$1,080' },
];

export const samples: readonly Sample[] = [
  {
    name: 'A bar that filters the table under it',
    html: `<div class="cf-stack">
  <cf-filter-bar noun="projects" table="#filter-bar-projects">
    ${search('Search projects', 'storefront')}
    <cf-select data-inner="team" name="team" label="Team"></cf-select>
    ${ENVIRONMENT}
  </cf-filter-bar>
  <cf-data-table id="filter-bar-projects" data-inner="projects" caption="Projects" hide-caption></cf-data-table>
</div>`,
    inner: {
      team: { options: [{ value: '', label: 'All teams' }, ...TEAMS], value: 'records' },
      environment: { options: ENVIRONMENTS, value: '' },
      projects: { columns: COLUMNS, rows: ROWS },
    },
  },
  {
    name: 'The bar alone, with a search and three filters in use',
    tag: 'cf-filter-bar',
    settings: { noun: 'projects', count: 12, total: 36 },
    html: search('Search projects', 'storefront') + TEAM + ENVIRONMENT,
    inner: { team: { options: TEAMS, values: ['records', 'billing'] }, environment: { options: ENVIRONMENTS, value: 'Production' } },
  },
  {
    name: 'The bar alone, with the numbers that the page counted',
    tag: 'cf-filter-bar',
    settings: { noun: 'invoices', count: 3, total: 48 },
    html: search('Search invoices', 'INV-2026') + STATUS,
    inner: { status: { options: STATUSES, value: 'late' } },
  },
];
