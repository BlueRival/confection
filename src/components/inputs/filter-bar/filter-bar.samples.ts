import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const TEAMS: SampleValue = [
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

export const samples: readonly Sample[] = [
  {
    name: 'Search and filters in use',
    tag: 'cf-filter-bar',
    settings: { noun: 'projects', count: 12, total: 36 },
    html: search('Search projects', 'storefront') + TEAM + ENVIRONMENT,
    inner: { team: { options: TEAMS, values: ['records', 'billing'] }, environment: { options: ENVIRONMENTS, value: 'Production' } },
  },
  {
    name: 'Only search, no filter active',
    tag: 'cf-filter-bar',
    settings: { noun: 'projects', count: 36, total: 36 },
    html: search('Search projects') + TEAM + ENVIRONMENT,
    inner: { team: { options: TEAMS, values: [] }, environment: { options: ENVIRONMENTS, value: '' } },
  },
  {
    name: 'Another noun, few results',
    tag: 'cf-filter-bar',
    settings: { noun: 'invoices', count: 3, total: 48 },
    html: search('Search invoices', 'INV-2026') + STATUS,
    inner: { status: { options: STATUSES, value: 'late' } },
  },
];
