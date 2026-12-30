import type { Example } from '../../spec-support/sample.ts';

const COLUMNS = [
  { key: 'name', label: 'Alert name' },
  { key: 'threshold', label: 'Threshold', numeric: true },
  { key: 'notify', label: 'Notifies' },
  { key: 'created', label: 'Created' },
];
const ROWS = [
  { id: 'spend-50', name: 'spend-50', threshold: '50 percent', notify: 'owners@example.test', created: 'Sep 8, 2026' },
  { id: 'spend-90', name: 'spend-90', threshold: '90 percent', notify: 'finance@example.test', created: 'Sep 8, 2026' },
  { id: 'spend-100', name: 'spend-100', threshold: '100 percent', notify: 'support@example.test', created: 'Oct 2, 2026' },
];
const GROUPS = [
  { value: 'owners', label: 'owners@example.test' },
  { value: 'finance', label: 'finance@example.test' },
  { value: 'support', label: 'support@example.test' },
];
const PROJECTS = [
  { value: 'records-phone-prod', label: 'records-phone-prod' },
  { value: 'records-phone-test', label: 'records-phone-test' },
];
const ROTATION = [
  { value: '30', label: '30 days' },
  { value: '90', label: '90 days' },
];
const LIST = `<div class="cf-stack">
  <header class="cf-cluster cf-cluster--between">
    <div class="cf-stack cf-stack--tight">
      <p class="cf-eyebrow-label">records-storefront-prod</p>
      <h1 class="cf-page-title">Budget alerts (3)</h1>
      <p class="cf-body-text">Budget alerts email a group when spend reaches a share of the monthly budget.</p>
    </div>
    <cf-button id="create-record-open" icon-start="plus">Create budget alert</cf-button>
  </header>
  <cf-data-table data-inner="alerts" caption="Budget alerts" hide-caption></cf-data-table>
</div>`;

export const example: Example = {
  title: 'Create a record',
  group: 'Pages',
  description:
    'The way from the primary button of a list, through a form, to the new record in the list. A form of three fields or fewer opens in a `modal-dialog`: the dialog moves the focus to the form and back to the button, and Escape closes it. Its fields stand in a `form` with a `stack`, and its `footer` slot holds Cancel and the button that creates the record. A longer form is a page of its own, as the example of a form on a page shows, with the list as the level above it in the `breadcrumb`. While the record is being created the button is `loading`. Afterward the list shows the new record, and a `toast` says that it was created.',
  samples: [
    {
      name: 'A short form in a dialog that the button opens',
      html: `${LIST}
<cf-modal-dialog id="create-record-dialog" heading="Create budget alert">
  <cf-form><form novalidate id="create-record-alert" class="cf-stack">
    <cf-text-input name="name" label="Alert name" required hint="Use lowercase letters, numbers, and hyphens."></cf-text-input>
    <cf-text-input name="threshold" label="Threshold" required suffix-text="percent" width="xs" inputmode="numeric" hint="Enter a number from 1 to 100."></cf-text-input>
    <cf-select data-inner="notify" name="notify" label="Who gets the email?" required placeholder="Select a group"></cf-select>
  </form></cf-form>
  <cf-button id="create-record-cancel" slot="footer" variant="tertiary">Cancel</cf-button>
  <cf-button slot="footer" type="submit" form="create-record-alert">Create budget alert</cf-button>
</cf-modal-dialog>`,
      inner: { alerts: { columns: COLUMNS, rows: ROWS }, notify: { options: GROUPS } },
      actions: [
        { from: 'create-record-open', on: 'click', does: 'show', to: 'create-record-dialog' },
        { from: 'create-record-cancel', on: 'click', does: 'close', to: 'create-record-dialog' },
        { from: 'create-record-alert', on: 'submit', does: 'close', to: 'create-record-dialog' },
      ],
    },
    {
      name: 'A longer form as a page of its own, while the record is created',
      html: `<div class="cf-container cf-container--text"><div class="cf-stack cf-stack--loose">
  <cf-breadcrumb>
    <cf-breadcrumb-item href="#projects">Projects</cf-breadcrumb-item><cf-breadcrumb-item href="#accounts">Service accounts</cf-breadcrumb-item><cf-breadcrumb-item>Create service account</cf-breadcrumb-item>
  </cf-breadcrumb>
  <header class="cf-stack cf-stack--tight"><p class="cf-eyebrow-label">Records team</p><h1 class="cf-page-title">Create service account</h1></header>
  <cf-form><form novalidate class="cf-stack">
    <cf-text-input name="name" label="Service account name" required hint="Use lowercase letters, numbers, and hyphens."></cf-text-input>
    <cf-select data-inner="project" name="project" label="Project" required placeholder="Select a project"></cf-select>
    <cf-textarea name="description" label="What does it do?" required rows="3" hint="State the workload and the permissions it needs."></cf-textarea>
    <cf-radio-group data-inner="rotation" name="rotation" label="How often do the keys rotate?" required inline></cf-radio-group>
    <div class="cf-cluster"><cf-button type="submit" loading>Creating the service account</cf-button><cf-button variant="tertiary" disabled>Cancel</cf-button></div>
  </form></cf-form>
</div></div>`,
      inner: { project: { options: PROJECTS }, rotation: { options: ROTATION } },
    },
  ],
};
