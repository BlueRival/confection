import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Heading, lead, and an action',
    tag: 'cf-page-header',
    settings: {
      eyebrow: 'Records portal',
      heading: 'Overview',
      lead: 'You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026.',
    },
    html: '<cf-button slot="actions" icon-start="plus">Request a project</cf-button>',
  },
  {
    name: 'Heading only',
    tag: 'cf-page-header',
    settings: { heading: 'Project requests' },
    html: '',
  },
  {
    name: 'Second-level heading with two actions',
    tag: 'cf-page-header',
    settings: { eyebrow: 'Cost reports', heading: 'Spend by team', headingLevel: 2, lead: 'Monthly cloud spend for each team, October 2026.' },
    html: '<cf-button slot="actions">Export report</cf-button><cf-button slot="actions" variant="secondary">Share</cf-button>',
  },
];
