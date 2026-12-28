import type { Sample } from '../../../../spec-support/sample.ts';

const fields =
  '<cf-text-input name="alert" label="Alert name" hint="A name that tells the project owners what the alert is for."></cf-text-input><cf-text-input name="threshold" label="Threshold" suffix-text="percent" width="5" hint="The share of the monthly budget that triggers the alert, from 1 to 100."></cf-text-input><cf-text-input name="recipients" label="Send the alert to" type="email" hint="A group address."></cf-text-input>';
const actions =
  '<cf-button slot="actions" type="submit">Save budget alert</cf-button><cf-button slot="actions" variant="tertiary">Cancel</cf-button>';
const breadcrumb =
  '<cf-breadcrumb slot="nav"><cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item><cf-breadcrumb-item href="#projects">Projects</cf-breadcrumb-item><cf-breadcrumb-item>Add a budget alert</cf-breadcrumb-item></cf-breadcrumb>';
const aside =
  '<cf-unordered-list slot="aside" variant="plain"><li><cf-link href="#alerts-guide">How budget alerts work</cf-link></li><li><cf-link href="#groups">Request a group address</cf-link></li></cf-unordered-list>';

export const samples: readonly Sample[] = [
  {
    name: 'Fields and actions',
    tag: 'cf-form-page',
    settings: {
      eyebrow: 'records-storefront-prod',
      heading: 'Add a budget alert',
      lead: 'The alert emails the recipients when spending reaches the threshold you choose.',
    },
    html: breadcrumb + fields + actions,
  },
  {
    name: 'With help beside the form',
    tag: 'cf-form-page',
    settings: { heading: 'Add a budget alert', asideHeading: 'Need help?' },
    html: breadcrumb + fields + actions + aside,
  },
  {
    name: 'A step with progress and saved notice',
    tag: 'cf-form-page',
    settings: { eyebrow: 'Step 3 of 4', heading: 'Add a budget alert', headingLevel: 2 },
    html:
      '<cf-button slot="nav" variant="tertiary" icon-start="arrow-left">Back</cf-button><cf-progress-bar slot="progress" size="sm" label="Request progress" value="50" value-text="2 of 4 steps complete"></cf-progress-bar><div slot="status" role="status"><cf-callout variant="success" heading="Budget alert saved">The project owners receive an email at 90 percent of the monthly budget.</cf-callout></div>' +
      fields +
      actions,
  },
];
