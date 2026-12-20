import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Search and filters',
    tag: 'cf-no-results-state',
    settings: { noun: 'projects', query: 'payroll', filters: ['Environment is Production'] },
    html: '',
  },
  {
    name: 'Search only with a note',
    tag: 'cf-no-results-state',
    settings: {
      noun: 'projects',
      query: 'payroll',
      searched: 'all projects in the records team',
      suggestions: ['Check the spelling', 'Try a shorter name', 'Search by project code'],
    },
    html: '',
  },
  {
    name: 'Filters only with an action',
    tag: 'cf-no-results-state',
    settings: { noun: 'findings', filters: ['Environment is Production', 'Records team is Storefront', 'Findings is 5 or more'], headingLevel: 3 },
    html: '<a slot="actions" href="#help">Ask for help</a>',
  },
];
