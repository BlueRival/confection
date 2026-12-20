import type { Sample } from '../../../../spec-support/sample.ts';

const row = (label: string, value: string): string => `<cf-key-value-list-row label="${label}">${value}</cf-key-value-list-row>`;

export const samples: readonly Sample[] = [
  {
    name: 'Details as a list',
    tag: 'cf-detail-panel',
    settings: { heading: 'Project details' },
    html: `<cf-key-value-list variant="bordered">${row('Project ID', 'records-storefront-prod')}${row('Team', 'Records team')}${row('Folder', 'Records / Storefront')}${row('Region', 'central-1')}</cf-key-value-list>`,
  },
  {
    name: 'Budget with a link and progress',
    tag: 'cf-detail-panel',
    settings: { heading: 'Budget for October 2026' },
    html:
      '<cf-link slot="link" href="#budget">View budget details</cf-link><cf-progress-bar label="Spend this month" value="48200" max="60000" value-text="$48,200 of $60,000"></cf-progress-bar>' +
      `<cf-key-value-list variant="bordered">${row('Forecast for the month', '$57,900')}${row('Alert threshold', '90 percent, $54,000')}</cf-key-value-list>`,
  },
  {
    name: 'Recent activity',
    tag: 'cf-detail-panel',
    settings: { heading: 'Recent activity', headingLevel: 3 },
    html: '<cf-link slot="link" href="#activity">View all activity</cf-link><cf-activity-item time="October 28, 2026, 2:15 p.m. UTC">Elena Ruiz changed the monthly budget from $55,000 to $60,000.</cf-activity-item><cf-activity-item time="October 24, 2026, 6:12 a.m. UTC">A new high finding was found on vm-batch-01.</cf-activity-item><cf-activity-item time="October 22, 2026, 4:40 p.m. UTC">Marcus Webb deployed a new revision.</cf-activity-item>',
  },
];
