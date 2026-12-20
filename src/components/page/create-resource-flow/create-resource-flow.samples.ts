import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ALERT_COLUMNS: SampleValue = [
  { key: 'name', label: 'Alert name' },
  { key: 'threshold', label: 'Threshold', numeric: true },
  { key: 'notify', label: 'Notifies' },
  { key: 'created', label: 'Created' },
];
const ALERT_ROWS: SampleValue = [
  { id: 'spend-50', name: 'spend-50', threshold: '50 percent', notify: 'owners@example.test', created: 'Sep 8, 2026' },
  { id: 'spend-90', name: 'spend-90', threshold: '90 percent', notify: 'finance@example.test', created: 'Sep 8, 2026' },
  { id: 'spend-100', name: 'spend-100', threshold: '100 percent', notify: 'support@example.test', created: 'Oct 2, 2026' },
];
const ACCOUNT_COLUMNS: SampleValue = [
  { key: 'name', label: 'Service account' },
  { key: 'rotation', label: 'Key rotation' },
  { key: 'owner', label: 'Owner group' },
  { key: 'created', label: 'Created' },
];
const ACCOUNT_ROWS: SampleValue = [
  { id: 'ivr-runner', name: 'ivr-runner', rotation: 'Every 30 days', owner: 'phone-ops', created: 'Aug 14, 2026' },
  { id: 'queue-reader', name: 'queue-reader', rotation: 'Every 90 days', owner: 'booking-dev', created: 'Sep 21, 2026' },
];
const GROUPS: SampleValue = [
  { value: 'owners', label: 'owners@example.test' },
  { value: 'finance', label: 'finance@example.test' },
  { value: 'support', label: 'support@example.test' },
];
const PROJECTS: SampleValue = [
  { value: 'records-phone-prod', label: 'records-phone-prod' },
  { value: 'records-phone-test', label: 'records-phone-test' },
];
const OWNERS: SampleValue = [
  { value: 'phone-ops', label: 'phone-ops@example.test' },
  { value: 'booking-dev', label: 'booking-dev@example.test' },
];
const ROTATION: SampleValue = [
  { value: '30', label: '30 days' },
  { value: '90', label: '90 days' },
];
const ALERT_TABLE = '<cf-data-table data-inner="alerts" caption="Budget alerts" hide-caption></cf-data-table>';
const ALERT_INNER = { alerts: { columns: ALERT_COLUMNS, rows: ALERT_ROWS }, notify: { options: GROUPS } };
const ALERT_FIELDS =
  '<cf-text-input slot="fields" name="name" label="Alert name" required hint="Use lowercase letters, numbers, and hyphens."></cf-text-input><cf-text-input slot="fields" name="threshold" label="Threshold" required suffix-text="percent" width="xs" inputmode="numeric" hint="Enter a number from 1 to 100."></cf-text-input><cf-select slot="fields" data-inner="notify" name="notify" label="Who gets the email?" required placeholder="Select a group"></cf-select>';
const ACCOUNT_FIELDS =
  '<cf-text-input slot="fields" name="name" label="Service account name" required hint="Use lowercase letters, numbers, and hyphens."></cf-text-input><cf-select slot="fields" data-inner="project" name="project" label="Project" required placeholder="Select a project"></cf-select><cf-textarea slot="fields" name="description" label="What does it do?" required rows="3" hint="State the workload and the permissions it needs."></cf-textarea><cf-radio-group slot="fields" data-inner="rotation" name="rotation" label="How often do the keys rotate?" required inline></cf-radio-group><cf-select slot="fields" data-inner="owner" name="owner" label="Owner group" required placeholder="Select a group"></cf-select>';
const TRAIL: SampleValue = [{ text: 'Projects', href: '#projects' }];
const ALERTS = {
  eyebrow: 'records-storefront-prod',
  heading: 'Budget alerts',
  lead: 'Budget alerts email a group when spend reaches a share of the monthly budget.',
  createLabel: 'Create budget alert',
  countText: '3 budget alerts',
  trail: TRAIL,
};

export const samples: readonly Sample[] = [
  {
    name: 'List with a create button',
    tag: 'cf-create-resource-flow',
    settings: { ...ALERTS, form: 'modal', listLabel: 'Budget alerts' },
    html: ALERT_TABLE + ALERT_FIELDS,
    inner: ALERT_INNER,
  },
  {
    name: 'Form open in a dialog',
    tag: 'cf-create-resource-flow',
    settings: { ...ALERTS, form: 'modal', view: 'form', cancelLabel: 'Cancel' },
    html: ALERT_TABLE + ALERT_FIELDS,
    inner: ALERT_INNER,
  },
  {
    name: 'Form open as a page, creating',
    tag: 'cf-create-resource-flow',
    settings: {
      eyebrow: 'Records team',
      heading: 'Service accounts',
      createLabel: 'Create service account',
      countText: '2 service accounts',
      listLabel: 'Service accounts',
      form: 'page',
      view: 'form',
      busy: true,
      trail: TRAIL,
      headingLevel: 2,
    },
    html: '<cf-data-table data-inner="accounts" caption="Service accounts" hide-caption></cf-data-table>' + ACCOUNT_FIELDS,
    inner: {
      accounts: { columns: ACCOUNT_COLUMNS, rows: ACCOUNT_ROWS },
      project: { options: PROJECTS },
      rotation: { options: ROTATION },
      owner: { options: OWNERS },
    },
  },
];
