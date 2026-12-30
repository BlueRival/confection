import type { Example } from '../../spec-support/sample.ts';

const check = (name: string, detail: string, tone: string, word: string): string =>
  `<cf-key-value-list-row label="${name}"><div class="cf-cluster cf-cluster--between cf-cluster--nowrap"><span>${detail}</span><cf-status form="pill" tone="${tone}" label="${word}"></cf-status></div></cf-key-value-list-row>`;
const SUMMARY = `<section class="cf-stack">
      <h2 class="cf-section-heading">Request summary</h2>
      <cf-key-value-list variant="bordered">
        <cf-key-value-list-row label="Request">REQ-2026-0412</cf-key-value-list-row>
        <cf-key-value-list-row label="Asks for">A new Test project, storefront-test</cf-key-value-list-row>
        <cf-key-value-list-row label="Requested by">Dana Ortiz</cf-key-value-list-row>
        <cf-key-value-list-row label="Monthly budget">$12,000</cf-key-value-list-row>
        <cf-key-value-list-row label="Submitted">October 30, 2026</cf-key-value-list-row>
      </cf-key-value-list>
    </section>`;
const EVIDENCE = `<section class="cf-stack">
      <h2 class="cf-section-heading">Evidence</h2>
      <cf-key-value-list variant="bordered">
        ${check('Budget code', 'Code 2410-REC-8812 is active for fiscal year 2027.', 'success', 'Passed')}
        ${check('Project name', 'storefront-test follows the naming standard.', 'success', 'Passed')}
        ${check('Finance approval', 'Signed by Priya Nair, October 29, 2026.', 'success', 'Attached')}
        ${check('Network exposure', '1 service requests a public address. The policy allows this only with an exception.', 'warning', 'Needs attention')}
      </cf-key-value-list>
    </section>`;
const OPTIONS = [
  { value: 'approve', label: 'Approve', hint: 'The platform team creates the project within 2 business days.' },
  { value: 'return', label: 'Return for changes', hint: 'The requester edits the request and submits it again.' },
  { value: 'reject', label: 'Reject', hint: 'The request is closed.' },
];

export const example: Example = {
  title: 'Review decision',
  group: 'Screens',
  description:
    'The screen where a reviewer reads a request and its evidence, records one decision with a reason, and submits it. A `grid` with a side column holds the request and the checks as two `key-value-list`s, each check with a `status` pill, beside a `card` with the form: a `radio-group`, a `textarea` and a button. After the decision, a `callout` takes the place of the card and says what happens next. The page keeps the choice and the reason, and swaps the card for the callout.',
  samples: [
    {
      name: 'The request and its evidence beside the decision',
      html: `<div class="cf-container cf-container--flush"><div class="cf-grid cf-grid--side-end cf-grid--loose">
  <div class="cf-stack cf-stack--loose">
    ${SUMMARY}
    ${EVIDENCE}
  </div>
  <cf-card heading="Your decision" heading-level="2">
    <cf-form><form novalidate class="cf-stack">
      <cf-radio-group data-inner="decision" name="decision" label="Decision" required></cf-radio-group>
      <cf-textarea name="reason" label="Reason for the requester" hint="Say what must change." rows="4"></cf-textarea>
      <div class="cf-cluster"><cf-button type="submit">Submit decision</cf-button></div>
    </form></cf-form>
  </cf-card>
</div></div>`,
      inner: { decision: { options: OPTIONS } },
    },
    {
      name: 'After the decision',
      html: `<div class="cf-container cf-container--flush"><div class="cf-grid cf-grid--side-end cf-grid--loose">
  <div class="cf-stack cf-stack--loose">
    ${SUMMARY}
  </div>
  <cf-callout variant="warning" heading="Request REQ-2026-0412 is returned" live>
    <p>Dana Ortiz receives an email with your reason and can submit the request again by Monday, November 16, 2026.</p>
    <cf-button slot="actions" variant="secondary" href="#approvals">Back to approvals</cf-button>
  </cf-callout>
</div></div>`,
    },
  ],
};
