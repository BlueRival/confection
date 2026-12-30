import type { Example } from '../../spec-support/sample.ts';

const ONE = `<cf-callout variant="brand" icon="arrow-right" heading="Remove public access from the object storage bucket parks-portal-exports.">
  <p class="cf-caption-text">Recommendation 1, do first</p>
  <p>The bucket holds 2,300 files and any internet user can read them. The finding is 21 days old, which is 14 days past the 7-day target for Critical findings.</p>
  <cf-key-value-list><cf-key-value-list-row label="Owner">Parks department application team</cf-key-value-list-row><cf-key-value-list-row label="Due">November 6, 2026</cf-key-value-list-row><cf-key-value-list-row label="Effect">Closes 1 of 3 Critical findings</cf-key-value-list-row></cf-key-value-list>
  <p class="cf-caption-text">Finding SEC-2026-1042, Section 4</p>
</cf-callout>`;

const LIST = `<ol class="cf-stack" style="margin: 0; padding: 0; list-style: none">
<li><cf-callout variant="brand" plain heading="Restrict remote desktop access on the firewall rules of the project water-billing-prod to the office network ranges.">
  <p class="cf-caption-text">Recommendation 2, do first</p>
  <p>Any internet address can open a remote desktop session to 3 virtual machines. The finding is 5 days old and the 7-day target ends on November 2, 2026.</p>
  <cf-key-value-list><cf-key-value-list-row label="Owner">Water utility application team</cf-key-value-list-row><cf-key-value-list-row label="Due">November 2, 2026</cf-key-value-list-row><cf-key-value-list-row label="Effect">Closes 1 of 3 Critical findings</cf-key-value-list-row></cf-key-value-list>
  <p class="cf-caption-text">Finding SEC-2026-1088, Section 4</p>
</cf-callout></li>
<li><cf-callout variant="brand" plain heading="Rotate the 6 service account keys older than 90 days in the project transit-trip-planner-prod.">
  <p class="cf-caption-text">Recommendation 3, do next</p>
  <p>The oldest key is 214 days old. Keys older than 90 days cause 6 of the 14 High findings.</p>
  <cf-key-value-list><cf-key-value-list-row label="Owner">Transit agency application team</cf-key-value-list-row><cf-key-value-list-row label="Due">December 4, 2026</cf-key-value-list-row><cf-key-value-list-row label="Effect">Closes 6 High findings</cf-key-value-list-row></cf-key-value-list>
  <p class="cf-caption-text">Finding SEC-2026-0931, Section 4</p>
</cf-callout></li>
</ol>`;

export const example: Example = {
  title: 'Recommendation',
  group: 'Documents',
  description:
    'One action for the reader of a report: what to do, why, who does it, by when, and what it changes. It is a `callout` of the type `brand` with the action as its title, the reason as text, and the facts in a `key-value-list`. Several in a row are `plain` callouts in a list, so the page does not fill with boxes.',
  samples: [
    { name: 'One recommendation at the end of a section', html: ONE },
    { name: 'A list of recommendations', html: LIST },
  ],
};
