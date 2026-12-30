import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Error with a list of links',
    tag: 'cf-callout',
    settings: { variant: 'error', heading: 'There is a problem', live: true },
    html: '<p>The form was not submitted. Correct these fields and submit it again.</p><ul><li><a href="#id-number">Enter your 9-digit ID number</a></li><li><a href="#record-date">Enter the date in the form MM/DD/YYYY</a></li></ul><a slot="actions" href="#help">Get help with this form</a>',
  },
  {
    name: 'The other types',
    html: `<div class="cf-stack">
  <cf-callout heading="The renewal year has changed">Reports are due April 15, 2027. Drafts saved before October 1 move to the new year by themselves.</cf-callout>
  <cf-callout variant="success" heading="Migration complete">All 14 production workloads now run in the new organization.<a slot="actions" href="#report">Open the report</a><a slot="actions" href="#guide">Read the guide</a></cf-callout>
  <cf-callout variant="warning" heading="Certificate expires in 14 days">Renew it before November 13, 2026 to avoid an outage.</cf-callout>
  <cf-callout variant="neutral">Project viewers can see the cost report but cannot change budgets.</cf-callout>
  <cf-callout variant="brand" heading="How long it takes">Most requests finish within 3 business days.</cf-callout>
  <cf-callout variant="neutral" plain>Payments are due within 30 days of the invoice date.</cf-callout>
  <cf-callout variant="brand" plain heading="Decision needed">Approve the migration budget for 2027, $1,250,000.</cf-callout>
  <cf-callout variant="restricted">Only people with a current training record may use this data. Do not send it by email. <a href="#policy">Read the records policy</a></cf-callout>
  <cf-callout variant="insight" strong><cf-stat-block label="Shorter batch run" value="40" unit="%"></cf-stat-block><p>The nightly batch ran in under 4 hours in October, down from more than 6 hours in September.</p><cf-source-reference-line label="Source" reference="Monitoring report, October 2026"></cf-source-reference-line></cf-callout>
</div>`,
  },
  {
    name: 'A type of your own',
    tag: 'cf-callout',
    settings: { color: 7, icon: 'graduation-cap', heading: 'Try it yourself' },
    html: 'Open a test project, add a budget of $10, and watch the first alert arrive.',
  },
];
