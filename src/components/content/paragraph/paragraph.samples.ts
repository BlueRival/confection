import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Plain paragraph',
    html: '<p class="cf-paragraph cf-body-text">The Records team owns the code and the data. The next review is on November 18, 2026.</p>',
  },
  {
    name: 'With a link and strong text',
    html: '<p class="cf-paragraph cf-body-text"><strong>Batch processing now finishes 40 percent faster</strong> than before. The <a href="#plan">migration plan</a> lists every step.</p>',
  },
  {
    name: 'Lead paragraph then body',
    html: '<div class="cf-stack"><p class="cf-lead-paragraph">Every project has a governed place to run.</p><p class="cf-paragraph cf-body-text">Organization policies apply when a project is created.</p></div>',
  },
];
