import type { Example } from '../../spec-support/sample.ts';

const answer = (label: string, value: string, href: string, action = 'Change'): string =>
  `<cf-key-value-list-row label="${label}"><div class="cf-cluster cf-cluster--between cf-cluster--nowrap"><span>${value}</span><a class="cf-link" href="${href}">${action}<span class="cf-visually-hidden-text"> ${label.toLowerCase()}</span></a></div></cf-key-value-list-row>`;
const section = (heading: string, rows: string): string =>
  `<section class="cf-stack"><h2 class="cf-section-heading">${heading}</h2><cf-key-value-list variant="bordered">${rows}</cf-key-value-list></section>`;
const top = (
  heading: string,
): string => `<div class="cf-cluster"><cf-button variant="tertiary" icon-start="arrow-left" href="#contact">Back</cf-button></div>
  <div class="cf-stack">
    <p class="cf-eyebrow-label">Project request</p>
    <cf-progress-bar label="Request progress" value="100" value-text="100 percent complete"></cf-progress-bar>
    <h1 class="cf-page-title">${heading}</h1>
  </div>`;
const PROJECT = section(
  'Project',
  answer('Project name', 'records-storefront-prod', '#name') +
    answer('Environment', 'Production', '#environment') +
    answer('Monthly budget', '$12,000', '#budget'),
);

export const example: Example = {
  title: 'Check your answers',
  group: 'Forms',
  description:
    'The last page of a form in steps: every answer the reader gave, in sections, with a link to change each one, a box to confirm, and the button that submits. The top is a Back `button`, an `eyebrow-label`, a `progress-bar` and the `page-title`. Each section is a `section-heading` with a `key-value-list`, and each row holds the answer and a link whose hidden text names the answer. The box and the button stand in a `form`, which shows the error when the box is not selected. The page opens the step of an answer when its link is chosen, and returns here after it.',
  samples: [
    {
      name: 'Every answer, each with a link to change it',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  ${top('Check your answers before you submit')}
  ${PROJECT}
  ${section('Contact', answer('Technical contact', 'Dana Ortiz', '#contact') + answer('Email address', 'dana.ortiz@example.test', '#email'))}
  <cf-form><form novalidate class="cf-stack">
    <cf-checkbox name="declared" label="I confirm that the details are correct and the budget is approved." required></cf-checkbox>
    <div class="cf-cluster"><cf-button type="submit">Submit request</cf-button></div>
  </form></cf-form>
</div></div>`,
    },
    {
      name: 'An answer is missing, and the box was not selected',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  ${top('Check your answers')}
  ${section('Contact', answer('Technical contact', 'Dana Ortiz', '#contact-2') + answer('Email address', 'Not provided', '#email-2', 'Add'))}
  <cf-form><form novalidate class="cf-stack">
    <cf-checkbox name="declared" label="I confirm that the details are correct and the budget is approved." required error="Confirm that the details are correct to submit the request"></cf-checkbox>
    <div class="cf-cluster"><cf-button type="submit">Submit request</cf-button></div>
  </form></cf-form>
</div></div>`,
    },
  ],
};
