import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'First use with an action',
    tag: 'cf-empty-state',
    settings: { heading: 'You have no projects yet', iconName: 'cloud' },
    html: 'A project holds the resources for one workload in one environment. Request your first project and the records team sets it up within 2 business days.<cf-button slot="actions">Request a project</cf-button><a slot="actions" href="#guide">Read the guide</a>',
  },
  {
    name: 'A search that found nothing',
    tag: 'cf-empty-state',
    settings: { kind: 'no-results', bordered: true, noun: 'projects', query: 'payroll', filters: ['Environment is Production'], headingLevel: 3 },
    html: '<a slot="actions" href="#help">Ask for help</a>',
  },
  {
    name: 'A region that failed to load',
    tag: 'cf-empty-state',
    settings: {
      kind: 'error',
      bordered: true,
      heading: 'We could not load the budget summary',
      reference: '7F3K-92QD',
      time: '14:32 UTC',
      statusHref: '#status',
    },
    html: 'Your data is safe and nothing was changed. Try again in a few minutes. If the problem continues, contact the records team.',
  },
];
