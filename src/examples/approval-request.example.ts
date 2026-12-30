import type { Example } from '../../spec-support/sample.ts';

const stage = (name: string, detail: string, status: string): string =>
  `<cf-timeline-event heading="${name}" status="${status}">${detail}</cf-timeline-event>`;
const event = (date: string, datetime: string, text: string): string =>
  `<cf-timeline-event heading="${text}" time="${date}" datetime="${datetime}"></cf-timeline-event>`;
const DETAILS = `<cf-card variant="subtle" heading="Request details" heading-level="2">
    <cf-key-value-list layout="stacked">
      <cf-key-value-list-row label="Workload">Storefront platform</cf-key-value-list-row>
      <cf-key-value-list-row label="Environment">Test</cf-key-value-list-row>
      <cf-key-value-list-row label="Monthly budget">$12,000</cf-key-value-list-row>
    </cf-key-value-list>
  </cf-card>`;

export const example: Example = {
  title: 'Approval request',
  group: 'Screens',
  description:
    'A request on its way from submission through review to a decision: where it stands, who acts next and by when, and what happened so far. A `card` holds the number with a `status` pill, the stages as a horizontal `timeline`, a `callout` for the next step, and the actions of the requester. The history is a second `timeline`, newest first. The details of the request stand in a `card` in the side column of a `grid`. The page sets the status of each stage and shows the buttons that fit the state; confirm a withdrawal with a `dialog`.',
  samples: [
    {
      name: 'In review, with the history and the details',
      html: `<div class="cf-container cf-container--flush"><div class="cf-grid cf-grid--side-end cf-grid--loose">
  <div class="cf-stack cf-stack--loose">
    <cf-card>
      <div class="cf-stack">
        <div class="cf-cluster"><span class="cf-caption-text">REQ-2026-0412</span><cf-status form="pill" tone="info" label="In review"></cf-status></div>
        <cf-timeline orientation="horizontal" label="Stages of the request">
          ${stage('Request', 'Submitted October 30, 2026', 'success')}
          ${stage('Review', 'Marcus Bell is reviewing', 'info')}
          ${stage('Decision', 'Due November 3, 2026', 'upcoming')}
          ${stage('Notification', 'Email to dana.ortiz.records@example.test', 'upcoming')}
        </cf-timeline>
        <cf-callout variant="neutral" icon="clock" heading="Next step">
          <p>Marcus Bell, platform support team, reviews this request.</p>
          <p><strong>By Tuesday, November 3, 2026</strong></p>
        </cf-callout>
        <div class="cf-cluster"><cf-button variant="tertiary">Withdraw request</cf-button></div>
      </div>
    </cf-card>
    <section class="cf-stack">
      <h2 class="cf-section-heading">Activity</h2>
      <cf-timeline label="Activity">
        ${event('October 30, 2026', '2026-10-30', 'The platform support team assigned Marcus Bell as reviewer.')}
        ${event('October 30, 2026', '2026-10-30', 'Dana Ortiz submitted the request.')}
        ${event('October 29, 2026', '2026-10-29', 'Dana Ortiz saved a draft.')}
      </cf-timeline>
    </section>
  </div>
  ${DETAILS}
</div></div>`,
    },
    {
      name: 'Returned to the requester',
      html: `<cf-card>
  <div class="cf-stack">
    <div class="cf-cluster"><span class="cf-caption-text">REQ-2026-0412</span><cf-status form="pill" tone="warning" label="Returned"></cf-status></div>
    <cf-timeline orientation="horizontal" label="Stages of the request">
      ${stage('Request', 'Submitted October 30, 2026', 'success')}
      ${stage('Review', 'Reviewed by Marcus Bell', 'success')}
      ${stage('Decision', 'Returned November 2, 2026', 'warning')}
      ${stage('Notification', 'Emailed November 2, 2026', 'success')}
    </cf-timeline>
    <cf-callout variant="neutral" icon="clock" heading="Next step">
      <p>Dana Ortiz edits the request and submits it again.</p>
      <p><strong>By Monday, November 16, 2026</strong></p>
    </cf-callout>
    <div class="cf-cluster"><cf-button>Edit and resubmit</cf-button></div>
  </div>
</cf-card>`,
    },
    {
      name: 'A draft',
      html: `<cf-card>
  <div class="cf-stack">
    <div class="cf-cluster"><span class="cf-caption-text">REQ-2026-0413</span><cf-status form="pill" tone="neutral" label="Draft"></cf-status></div>
    <cf-timeline orientation="horizontal" label="Stages of the request">
      ${stage('Request', 'Draft saved October 29, 2026', 'info')}
      ${stage('Review', 'Starts when you submit', 'upcoming')}
      ${stage('Decision', 'Within 2 business days of submission', 'upcoming')}
      ${stage('Notification', 'Email to dana.ortiz.records@example.test', 'upcoming')}
    </cf-timeline>
    <div class="cf-cluster"><cf-button>Submit for approval</cf-button><cf-button variant="tertiary">Delete draft</cf-button></div>
  </div>
</cf-card>`,
    },
  ],
};
