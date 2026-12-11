import type { Sample } from '../../../../spec-support/sample.ts';

const fields =
  '<bx-text-input name="alert" label="Alert name" hint="A name that tells the project owners what the alert is for."></bx-text-input><bx-text-input name="threshold" label="Threshold" suffix-text="percent" width="5" hint="The share of the monthly budget that triggers the alert, from 1 to 100."></bx-text-input><bx-text-input name="recipients" label="Send the alert to" type="email" hint="A group address."></bx-text-input>';
const actions = '<bx-button slot="actions" type="submit">Save budget alert</bx-button><bx-button slot="actions" variant="tertiary">Cancel</bx-button>';
const breadcrumb = '<bx-breadcrumb slot="nav"><bx-breadcrumb-item href="#home">Home</bx-breadcrumb-item><bx-breadcrumb-item href="#projects">Projects</bx-breadcrumb-item><bx-breadcrumb-item>Add a budget alert</bx-breadcrumb-item></bx-breadcrumb>';
const aside = '<bx-unordered-list slot="aside" variant="plain"><li><bx-link href="#alerts-guide">How budget alerts work</bx-link></li><li><bx-link href="#groups">Request a group address</bx-link></li></bx-unordered-list>';

export const samples: readonly Sample[] = [
  { name: 'Fields and actions', tag: 'bx-form-page', settings: { eyebrow: 'records-storefront-prod', heading: 'Add a budget alert', lead: 'The alert emails the recipients when spending reaches the threshold you choose.' }, html: breadcrumb + fields + actions },
  { name: 'With help beside the form', tag: 'bx-form-page', settings: { heading: 'Add a budget alert', asideHeading: 'Need help?' }, html: breadcrumb + fields + actions + aside },
  {
    name: 'A step with progress and saved notice',
    tag: 'bx-form-page',
    settings: { eyebrow: 'Step 3 of 4', heading: 'Add a budget alert', headingLevel: 2 },
    html: '<bx-button slot="nav" variant="tertiary" icon-start="arrow-left">Back</bx-button><bx-progress-bar slot="progress" size="sm" label="Request progress" value="50" value-text="2 of 4 steps complete"></bx-progress-bar><div slot="status" role="status"><bx-success-callout heading="Budget alert saved">The project owners receive an email at 90 percent of the monthly budget.</bx-success-callout></div>' + fields + actions,
  },
];
