import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Confirmation page',
  group: 'Pages',
  description:
    'The page after a reader submits a form: that it worked, the reference number, and what happens next. The `page-title` says what is done. A strong `callout` in the color of success holds the reference number and where the confirmation went. The steps that follow are an `ordered-list` under a `section-heading`, and the ways onward are a `link-list` under a `divider`. Say every step with who does it and how long it takes.',
  samples: [
    {
      name: 'With the reference number and the next steps',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  <h1 class="cf-page-title">Request submitted</h1>
  <cf-callout variant="success" strong heading="Your reference number is REQ-2026-04817"><p>We sent a confirmation to dana.ortiz@example.test.</p></cf-callout>
  <section class="cf-stack">
    <h2 class="cf-section-heading">What happens next</h2>
    <cf-ordered-list>
      <li>The platform support team reviews your request within 2 business days. A reviewer may email you with questions.</li>
      <li>The security officer approves the production environment.</li>
      <li>The team creates the project and adds your group. This takes up to 3 business days after approval.</li>
      <li>You receive an email with the project ID.</li>
    </cf-ordered-list>
  </section>
  <hr class="cf-divider">
  <cf-link-list>
    <cf-link-list-item href="#requests">View your requests</cf-link-list-item>
    <cf-link-list-item href="#new">Start another request</cf-link-list-item>
  </cf-link-list>
</div></div>`,
    },
    {
      name: 'Short, with one way onward',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  <h1 class="cf-page-title">Budget alert saved</h1>
  <cf-callout variant="success" strong heading="The alert is on"><p>Project owners receive an email at 50, 90 and 100 percent of the monthly budget.</p></cf-callout>
  <div class="cf-cluster"><cf-button variant="secondary" href="#alerts">Back to budget alerts</cf-button></div>
</div></div>`,
    },
  ],
};
