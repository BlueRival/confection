import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const TABLE = '<table><caption>Budget alerts</caption><thead><tr><th scope="col">Alert name</th><th scope="col">Threshold</th><th scope="col">Notifies</th></tr></thead><tbody><tr><td><a href="#spend-50">spend-50</a></td><td>50 percent</td><td>owners@example.test</td></tr><tr><td><a href="#spend-90">spend-90</a></td><td>90 percent</td><td>finance@example.test</td></tr><tr><td><a href="#spend-100">spend-100</a></td><td>100 percent</td><td>support@example.test</td></tr></tbody></table>';
const ALERT_FIELDS =
  '<bx-text-input slot="fields" name="name" label="Alert name" required hint="Use lowercase letters, numbers, and hyphens."></bx-text-input><bx-text-input slot="fields" name="threshold" label="Threshold" required suffix="percent" width="xs" inputmode="numeric" hint="Enter a number from 1 to 100."></bx-text-input><bx-select slot="fields" name="notify" label="Who gets the email?" required placeholder="Select a group"></bx-select>';
const ACCOUNT_FIELDS =
  '<bx-text-input slot="fields" name="name" label="Service account name" required hint="Use lowercase letters, numbers, and hyphens."></bx-text-input><bx-select slot="fields" name="project" label="Project" required placeholder="Select a project"></bx-select><bx-textarea slot="fields" name="description" label="What does it do?" required rows="3" hint="State the workload and the permissions it needs."></bx-textarea>';
const TRAIL: SampleValue = [{ text: 'Projects', href: '#projects' }];
const ALERTS = { eyebrow: 'records-storefront-prod', heading: 'Budget alerts', lead: 'Budget alerts email a group when spend reaches a share of the monthly budget.', createLabel: 'Create budget alert', countText: '3 budget alerts', trail: TRAIL };

export const samples: readonly Sample[] = [
  { name: 'List with a create button', tag: 'bx-create-resource-flow', settings: { ...ALERTS, form: 'modal', listLabel: 'Budget alerts' }, html: TABLE + ALERT_FIELDS },
  { name: 'Form open in a dialog', tag: 'bx-create-resource-flow', settings: { ...ALERTS, form: 'modal', view: 'form', cancelLabel: 'Cancel' }, html: TABLE + ALERT_FIELDS },
  {
    name: 'Form open as a page, creating',
    tag: 'bx-create-resource-flow',
    settings: { eyebrow: 'Records team', heading: 'Service accounts', createLabel: 'Create service account', countText: '2 service accounts', listLabel: 'Service accounts', form: 'page', view: 'form', busy: true, trail: TRAIL, headingLevel: 2 },
    html: ACCOUNT_FIELDS,
  },
];
