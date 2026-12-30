import type { Example } from '../../spec-support/sample.ts';

const FORM = `<cf-form><form novalidate class="cf-stack">
      <cf-text-input name="alert" label="Alert name" hint="A name that tells the project owners what the alert is for."></cf-text-input>
      <cf-text-input name="threshold" label="Threshold" suffix-text="percent" width="5" hint="The share of the monthly budget that triggers the alert, from 1 to 100."></cf-text-input>
      <cf-text-input name="recipients" label="Send the alert to" type="email" hint="A group address."></cf-text-input>
      <div class="cf-cluster"><cf-button type="submit">Save budget alert</cf-button><cf-button variant="tertiary">Cancel</cf-button></div>
    </form></cf-form>`;
const BREADCRUMB = `<cf-breadcrumb>
    <cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item><cf-breadcrumb-item href="#projects">Projects</cf-breadcrumb-item><cf-breadcrumb-item>Add a budget alert</cf-breadcrumb-item>
  </cf-breadcrumb>`;
const heading = (eyebrow: string, between = ''): string => `<header class="cf-stack cf-stack--tight">
      <p class="cf-eyebrow-label">${eyebrow}</p>
      ${between}
      <h1 class="cf-page-title">Add a budget alert</h1>
      <p class="cf-lead-paragraph">The alert emails the recipients when spending reaches the threshold you choose.</p>
    </header>`;

export const example: Example = {
  title: 'Form on a page',
  group: 'Pages',
  description:
    'A page that holds one form, or one step of a longer form. A text `container` keeps it at the width of a line of text. From the top: a `breadcrumb`, or a Back `button` on a step; the `eyebrow-label`, the `page-title` and a `lead-paragraph`; then a `form` with its fields in a `stack`, and a `cluster` with the button that sends the form first and Cancel after it. The `form` checks the fields and lists the problems above them. Help that the reader may need while filling in the form is a subtle `card` in the side column of a `grid`. A step shows a `progress-bar` under the eyebrow, and the result of the last save as a `callout` with `role="status"`.',
  samples: [
    {
      name: 'Fields and actions',
      html: `<div class="cf-container cf-container--text"><div class="cf-stack cf-stack--loose">
  ${BREADCRUMB}
  ${heading('records-storefront-prod')}
  ${FORM}
</div></div>`,
    },
    {
      name: 'With help beside the form',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  ${BREADCRUMB}
  <div class="cf-grid cf-grid--side-end">
    <div class="cf-stack cf-stack--loose">
    ${heading('records-storefront-prod')}
    ${FORM}
    </div>
    <cf-card variant="subtle" heading="Need help?" heading-level="2">
      <cf-link-list compact>
        <cf-link-list-item href="#alerts-guide">How budget alerts work</cf-link-list-item>
        <cf-link-list-item href="#groups">Request a group address</cf-link-list-item>
      </cf-link-list>
    </cf-card>
  </div>
</div></div>`,
    },
    {
      name: 'A step of a longer form, after a save',
      html: `<div class="cf-container cf-container--text"><div class="cf-stack cf-stack--loose">
  <div><cf-button variant="tertiary" icon-start="arrow-left">Back</cf-button></div>
  ${heading('Step 3 of 4', '<cf-progress-bar size="sm" label="Request progress" value="50" value-text="2 of 4 steps complete"></cf-progress-bar>')}
  <div role="status"><cf-callout variant="success" heading="Budget alert saved">The project owners receive an email at 90 percent of the monthly budget.</cf-callout></div>
  ${FORM}
</div></div>`,
    },
  ],
};
