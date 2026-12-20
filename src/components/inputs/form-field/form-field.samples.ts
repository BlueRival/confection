import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Text field with a hint',
    tag: 'cf-form-field',
    settings: { label: 'Project name', hint: 'Use lowercase letters, numbers, and hyphens.' },
    html: '<input class="cf-text-input" name="project" value="records-storefront-prod">',
  },
  {
    name: 'Optional, with an error',
    tag: 'cf-form-field',
    settings: { label: 'Cost center', optional: true, error: 'Enter a cost center such as CC-2026-0412' },
    html: '<input class="cf-text-input" name="cost" value="CC">',
  },
  {
    name: 'Group of checkboxes',
    tag: 'cf-form-field',
    settings: { label: 'Which alerts do you want?', hint: 'Choose all that apply.', group: true },
    html: '<cf-checkbox name="alerts" value="budget" label="Budget alerts" checked></cf-checkbox><cf-checkbox name="alerts" value="findings" label="Security findings"></cf-checkbox><cf-checkbox name="alerts" value="approvals" label="Pending approvals"></cf-checkbox>',
  },
];
