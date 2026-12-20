import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const SUMMARY = '<cf-key-value-list slot="summary" data-inner="summary" variant="bordered"></cf-key-value-list>';
const SUMMARY_ROWS: SampleValue = [
  { label: 'Request', value: 'REQ-2026-0412' },
  { label: 'Asks for', value: 'A new Test project, storefront-test' },
  { label: 'Requested by', value: 'Dana Ortiz' },
  { label: 'Monthly budget', value: '$12,000' },
  { label: 'Submitted', value: 'October 30, 2026' },
];
const OPTIONS: SampleValue = [
  { value: 'approve', label: 'Approve', hint: 'The platform team creates the project within 2 business days.' },
  { value: 'return', label: 'Return for changes', hint: 'The requester edits the request and submits it again.' },
  { value: 'reject', label: 'Reject', hint: 'The request is closed.' },
];
const DECISION = (choice: string): string =>
  `<form slot="decision" class="cf-stack"><cf-radio-group data-inner="decision-${choice || 'none'}" name="decision" label="Decision" required></cf-radio-group><cf-textarea name="reason" label="Reason for the requester" hint="Say what must change." rows="4"></cf-textarea><cf-button type="submit" variant="primary">Submit decision</cf-button></form>`;
const inner = (name: string, choice: string): Record<string, Record<string, SampleValue>> => ({
  summary: { rows: SUMMARY_ROWS },
  [name]: { options: OPTIONS, value: choice },
});
const EVIDENCE: SampleValue = [
  { name: 'Budget code', result: 'Passed', detail: 'Code 2410-REC-8812 is active for fiscal year 2027.' },
  { name: 'Project name', result: 'Passed', detail: 'storefront-test follows the naming standard.' },
  {
    name: 'Finance approval',
    result: 'Attached',
    detail: 'Signed by Priya Nair, October 29, 2026.',
    link: 'finance-approval-2026-0412.pdf',
    href: '#document',
  },
  {
    name: 'Network exposure',
    result: 'Needs attention',
    detail: '1 service requests a public address. The policy allows this only with an exception.',
  },
];

export const samples: readonly Sample[] = [
  {
    name: 'Summary, evidence, and decision',
    tag: 'cf-review-decision',
    settings: { summaryHeading: 'Request summary', decisionHeading: 'Your decision', evidence: EVIDENCE },
    html: SUMMARY + DECISION('none'),
    inner: inner('decision-none', ''),
  },
  {
    name: 'Summary and decision only',
    tag: 'cf-review-decision',
    settings: { summaryHeading: 'Request summary', decisionHeading: 'Your decision', headingLevel: 3 },
    html: SUMMARY + DECISION('return'),
    inner: inner('decision-return', 'return'),
  },
  {
    name: 'Decision recorded',
    tag: 'cf-review-decision',
    settings: {
      summaryHeading: 'Request summary',
      result: 'returned',
      resultHeading: 'Request REQ-2026-0412 is returned',
      resultText: 'Dana Ortiz receives an email with your reason and can submit the request again by Monday, November 16, 2026.',
    },
    inner: { summary: { rows: SUMMARY_ROWS } },
    html: SUMMARY + '<cf-button slot="result-actions" variant="secondary" href="#approvals">Back to approvals</cf-button>',
  },
];
