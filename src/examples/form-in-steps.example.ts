import type { Example } from '../../spec-support/sample.ts';

const step = (label: string, content: string): string => `<cf-stepper-step label="${label}">${content}</cf-stepper-step>`;
const form = (fields: string): string => `<cf-form><form novalidate class="cf-stack">${fields}</form></cf-form>`;
const answer = (label: string, value: string, href: string): string =>
  `<cf-key-value-list-row label="${label}"><div class="cf-cluster cf-cluster--between cf-cluster--nowrap"><span>${value}</span><a class="cf-link" href="${href}">Change<span class="cf-visually-hidden-text"> ${label.toLowerCase()}</span></a></div></cf-key-value-list-row>`;

const STEPS = [
  step(
    'Workload',
    form(
      '<cf-text-input name="workload" label="Workload name" hint="The name your team uses for the application."></cf-text-input><cf-textarea name="description" label="What does the workload do?" hint="Describe it in 1 or 2 sentences." rows="3"></cf-textarea>',
    ),
  ),
  step(
    'Budget',
    form(
      '<cf-text-input name="budget" label="Monthly budget" prefix-text="$" inputmode="numeric" width="10" hint="Whole dollars, for example 12000."></cf-text-input><cf-text-input name="billing" label="Billing code" width="10" hint="The 8 characters on your budget sheet."></cf-text-input>',
    ),
  ),
  step(
    'Check your answers',
    `<div class="cf-stack"><cf-key-value-list variant="bordered">${answer('Workload name', 'Storefront portal', '#workload')}${answer('Monthly budget', '$12,000.00', '#budget')}${answer('Billing code', 'RS-48213', '#billing')}</cf-key-value-list>${form('<cf-checkbox name="declared" label="I confirm that the information in this request is correct." required></cf-checkbox>')}</div>`,
  ),
].join('');
const SAVE = '<cf-button slot="actions" variant="secondary">Save and come back later</cf-button>';
const DONE = `<div slot="done" class="cf-stack">
  <cf-callout variant="success" heading="Request sent">Your request has the number RQ-2291. The platform team answers within 2 working days.</cf-callout>
  <div class="cf-cluster"><cf-button variant="secondary" href="#requests">See all requests</cf-button></div>
</div>`;

export const example: Example = {
  title: 'Form in steps',
  group: 'Forms',
  description:
    'A long request in short steps, with a way back and the answers to check before it is sent. It is a `stepper` whose steps hold content. Each step holds a `form` with a few fields: Continue checks that form, and stays on the step while it finds a problem. The last step shows the answers in a `key-value-list`, each with a link that changes it: the page sets `current` of the stepper to the step of that answer. `finish-label` names the button of the last step. When the stepper sends `cf-complete`, the page sends the answers, and the `done` slot shows the confirmation. A button that saves the request for later goes in the `actions` slot. With `vertical` the steps run down the side, and the fields stand inside the current step.',
  samples: [
    {
      name: 'A step with its fields',
      tag: 'cf-stepper',
      settings: { current: 2, label: 'Request a workload', finishLabel: 'Submit request' },
      html: STEPS + SAVE + DONE,
    },
    {
      name: 'The last step: the answers to check, steps down the side',
      tag: 'cf-stepper',
      settings: { current: 3, vertical: true, label: 'Request a workload', finishLabel: 'Submit request' },
      html: STEPS + DONE,
    },
    {
      name: 'After the last step',
      tag: 'cf-stepper',
      settings: { current: 4, label: 'Request a workload' },
      html: STEPS + DONE,
    },
  ],
};
