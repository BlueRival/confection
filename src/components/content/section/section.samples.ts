import type { Sample } from '../../../../spec-support/sample.ts';

const p = (text: string): string => `<p class="cf-paragraph">${text}</p>`;

export const samples: readonly Sample[] = [
  {
    name: 'Sections at three levels, with a link that shows a number',
    tag: 'cf-section',
    settings: { heading: 'Requirements', numbering: 'numbers', start: 4 },
    html: `${p('These rules apply to every project created on or after November 16, 2026.')}
<cf-section heading="Labels">
  ${p('Every project must have the labels department, workload, environment and cost center. The values are in <cf-link href="#label-values" section-text="number">section</cf-link>.')}
  <cf-section heading="Projects without a cost center">${p('A project without a cost center is paid by the department that asked for it.')}</cf-section>
</cf-section>
<cf-section id="label-values" heading="Label values">${p('The platform team publishes the values that each label may have.')}</cf-section>`,
  },
  {
    name: 'A report with a summary, a section and two appendices',
    html: `<cf-section heading="Summary" numbering="none">${p('Spend rose 8.0 percent in the third quarter of 2026. <cf-link href="#cost-by-project" section-text="number"></cf-link> lists the cost of each project.')}</cf-section>
<cf-section heading="Spend by department" start="1">${p('The Parks department spent the most: $412,300.')}</cf-section>
<cf-section id="cost-by-project" heading="Cost by project" numbering="letters" number-label="Appendix" start="1">${p('Sorted by cost, highest first.')}</cf-section>
<cf-section heading="How shared costs are split" numbering="letters" number-label="Appendix">${p('Each department pays the share of traffic it sent.')}</cf-section>`,
  },
  {
    name: 'Roman numerals, with a line below the heading',
    html: `<cf-section heading="Shared network costs follow the traffic of each department" numbering="roman" start="1" ruled>
  <p class="cf-lead-paragraph">The shared network cost $76,900 in the third quarter of 2026.</p>
  <ul class="cf-unordered-list"><li>The Parks department sent 41 percent of the traffic and paid $31,500.</li><li>The Transit agency sent 27 percent and paid $20,800.</li></ul>
  <p class="cf-caption-text">Source: Billing export, read October 2, 2026.</p>
</cf-section>
<cf-section heading="Forecast for 2027" numbering="roman" ruled>${p('Traffic grows by 6 percent a year at the present pace.')}</cf-section>`,
  },
];
