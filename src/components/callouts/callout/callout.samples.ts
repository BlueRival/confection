import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Info with a title',
    tag: 'cf-callout',
    settings: { heading: 'The renewal year has changed' },
    html: 'Reports are due April 15, 2027. Drafts saved before October 1 move to the new year without any action from you.',
  },
  {
    name: 'Success with actions',
    tag: 'cf-callout',
    settings: { variant: 'success', heading: 'Migration complete' },
    html: 'All 14 production workloads now run in the new organization.<a slot="actions" href="#report">Open the report</a><a slot="actions" href="#guide">Read the guide</a>',
  },
  {
    name: 'Neutral without a title',
    tag: 'cf-callout',
    settings: { variant: 'neutral' },
    html: 'Project viewers can see the cost report but cannot change budgets. Ask a project owner for edit access.',
  },
];
