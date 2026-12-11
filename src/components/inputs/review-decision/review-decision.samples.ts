import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const SUMMARY = '<bx-key-value-list slot="summary" variant="bordered"><bx-key-value-list-row label="Request">REQ-2026-0412</bx-key-value-list-row><bx-key-value-list-row label="Asks for">A new Test project, storefront-test</bx-key-value-list-row><bx-key-value-list-row label="Requested by">Dana Ortiz</bx-key-value-list-row><bx-key-value-list-row label="Monthly budget">$12,000</bx-key-value-list-row></bx-key-value-list>';
const DECISION = '<form slot="decision" class="bx-stack"><fieldset class="bx-stack"><legend>Decision</legend><label><input type="radio" name="decision" value="approve"> Approve</label><label><input type="radio" name="decision" value="return"> Return for changes</label><label><input type="radio" name="decision" value="reject"> Reject</label></fieldset><bx-textarea name="reason" label="Reason for the requester" hint="Say what must change." rows="4"></bx-textarea><bx-button type="submit" variant="primary">Submit decision</bx-button></form>';
const EVIDENCE: SampleValue = [
  { name: 'Budget code', result: 'Passed', detail: 'Code 2410-REC-8812 is active for fiscal year 2027.' },
  { name: 'Project name', result: 'Passed', detail: 'storefront-test follows the naming standard.' },
  { name: 'Finance approval', result: 'Attached', detail: 'Signed by Priya Nair, October 29, 2026.', link: 'finance-approval-2026-0412.pdf', href: '#document' },
  { name: 'Network exposure', result: 'Needs attention', detail: '1 service requests a public address. The policy allows this only with an exception.' },
];

export const samples: readonly Sample[] = [
  { name: 'Summary, evidence, and decision', tag: 'bx-review-decision', settings: { summaryHeading: 'Request summary', decisionHeading: 'Your decision', evidence: EVIDENCE }, html: SUMMARY + DECISION },
  { name: 'Summary and decision only', tag: 'bx-review-decision', settings: { summaryHeading: 'Request summary', decisionHeading: 'Your decision', headingLevel: 3 }, html: SUMMARY + DECISION },
  { name: 'Decision recorded', tag: 'bx-review-decision', settings: { summaryHeading: 'Request summary', result: 'returned', resultHeading: 'Request REQ-2026-0412 is returned', resultText: 'Dana Ortiz receives an email with your reason and can submit the request again by Monday, November 16, 2026.' }, html: SUMMARY + '<bx-button slot="result-actions" variant="secondary" href="#approvals">Back to approvals</bx-button>' },
];
