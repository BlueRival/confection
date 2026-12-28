import type { Sample } from '../../../../spec-support/sample.ts';

const p = (text: string): string => `<p class="cf-paragraph">${text}</p>`;
const sheet = (name: string, content: string): string =>
  `<section class="cf-document-page" aria-label="${name}"><div class="cf-document-page__body">${content}</div></section>`;

export const samples: readonly Sample[] = [
  {
    name: 'Contents of a policy, taken from its sections',
    html: `<div id="toc-policy" class="cf-stack">
<cf-table-of-contents for="toc-policy"></cf-table-of-contents>
<cf-section heading="Purpose" start="1">${p('This standard sets the labels that every project must carry.')}</cf-section>
<cf-section heading="Requirements">
  <cf-section heading="Labels">${p('Every project must have the labels department, workload and environment.')}</cf-section>
  <cf-section heading="Label values">${p('The platform team publishes the values that each label may have.')}</cf-section>
</cf-section>
<cf-section heading="Revision history">${p('Version 1.0 was approved on November 16, 2026.')}</cf-section>
</div>`,
  },
  {
    name: 'Contents of a printed report, with the page of each section',
    html: `<div id="toc-report" class="cf-document-page__canvas cf-stack">
${sheet('Contents, page 1 of 3', '<cf-table-of-contents for="toc-report" pages></cf-table-of-contents>')}
${sheet(
  'Report, page 2 of 3',
  `<cf-section heading="Executive summary" numbering="none">${p('Spend rose 8.0 percent in the third quarter of 2026.')}</cf-section><cf-section heading="Spend by department" start="1"><cf-section heading="Parks department">${p('The Parks department spent $412,300.')}</cf-section><cf-section heading="Transit agency">${p('The Transit agency spent $318,900.')}</cf-section></cf-section>`,
)}
${sheet(
  'Appendix, page 3 of 3',
  `<cf-section heading="Cost by project" numbering="letters" number-label="Appendix" start="1">${p('Sorted by cost, highest first.')}</cf-section>`,
)}
</div>`,
  },
  {
    name: 'Three levels, under another heading',
    html: `<div id="toc-guide" class="cf-stack">
<cf-table-of-contents for="toc-guide" heading="In this guide" depth="3"></cf-table-of-contents>
<cf-section heading="Request a project" start="1">
  <cf-section heading="Before you start">
    <cf-section heading="Your cost center">${p('Ask the budget office for the number of your cost center.')}</cf-section>
    <cf-section heading="Your groups">${p('Name one group of owners and one group of readers.')}</cf-section>
  </cf-section>
  <cf-section heading="Send the request">${p('The platform team answers within 2 business days.')}</cf-section>
</cf-section>
</div>`,
  },
];
