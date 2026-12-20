import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'First use with an action',
    tag: 'cf-empty-state',
    settings: { heading: 'You have no projects yet', iconName: 'cloud' },
    html: 'A project holds the resources for one workload in one environment. Request your first project and the records team sets it up within 2 business days.<cf-button slot="actions">Request a project</cf-button><a slot="actions" href="#guide">Read the guide</a>',
  },
  {
    name: 'Cleared list with a border',
    tag: 'cf-empty-state',
    settings: { heading: 'No approvals waiting', iconName: 'success', bordered: true },
    html: 'You have approved or returned every request assigned to you. New requests appear here and arrive by email.<a slot="actions" href="#history">View approval history</a>',
  },
  {
    name: 'Nothing shared yet',
    tag: 'cf-empty-state',
    settings: { heading: 'No budgets are shared with you', iconName: 'lock', bordered: true, headingLevel: 3 },
    html: 'Budgets appear here when a project owner adds you as a viewer. Ask the owner of the project.',
  },
];
