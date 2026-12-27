import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'With name and role',
    tag: 'cf-block-quote',
    settings: { name: 'Dana Whitfield', detail: 'Operations lead, Records team' },
    html: '<p>The move took one weekend and no customer noticed. We had planned for a week of problems, with people on call day and night. What helped most was the trial run two weeks before, because it showed us the three jobs that nobody had written down.</p>',
  },
  {
    name: 'With a source label',
    tag: 'cf-block-quote',
    settings: { name: 'Records team', detail: 'Quarterly review', sourceLabel: 'October 2026' },
    html: '<p>Every project now has an owner.</p><p>Every owner has a budget.</p>',
  },
  { name: 'Without attribution', tag: 'cf-block-quote', html: '<p>Batch processing now finishes 40 percent faster than on the old cluster.</p>' },
];
