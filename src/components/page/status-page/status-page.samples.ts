import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const service = (name: string, description: string, state: string): string =>
  `<cf-status-service name="${name}" description="${description}" state="${state}"></cf-status-service>`;
const services = (states: Record<string, string>): string =>
  [
    ['Project requests', 'Create and manage projects.'],
    ['Approvals', 'Review and approve requests.'],
    ['Containers hosting', 'Run containers for applications.'],
    ['Cloud VPN', 'Connect projects to on-premises networks.'],
  ]
    .map(([name, description]) => service(name ?? '', description ?? '', states[name ?? ''] ?? 'Operational'))
    .join('');
const notice = (kind: string, heading: string, stage: string, when: string, text: string, datetime = ''): string =>
  `<cf-status-notice kind="${kind}" heading="${heading}" stage="${stage}" when="${when}"${datetime ? ` datetime="${datetime}"` : ''} href="#notice">${text}</cf-status-notice>`;
const MAINTENANCE = notice(
  'maintenance',
  'Portal database upgrade',
  'Scheduled',
  'Saturday, November 14, 2026, 6:00 to 9:00 a.m. UTC',
  'The portal and the request form are unavailable. Running workloads are not affected.',
);
const HISTORY =
  '<cf-table slot="history" data-inner="history" stacked caption="Uptime and incidents by service, past 90 days" label="Past 90 days, scrollable"></cf-table><a slot="history-link" href="#incident-history">View every incident from the past 90 days</a>';
const HISTORY_COLUMNS: SampleValue = [{ label: 'Service' }, { label: 'Uptime', numeric: true }, { label: 'Incidents', numeric: true }];
const HISTORY_ROWS: SampleValue = [
  ['Project requests', '99.71%', '3'],
  ['Approvals', '99.93%', '1'],
  ['Containers hosting', '99.88%', '2'],
  ['Cloud VPN', '99.97%', '1'],
];

export const samples: readonly Sample[] = [
  {
    name: 'All operational, maintenance planned',
    tag: 'cf-status-page',
    settings: { eyebrow: 'Cloud platform', heading: 'Service status', summary: 'No incidents are open. Planned maintenance is listed below.' },
    html:
      '<span slot="lead">Checked at <time datetime="2026-10-30T14:30:00Z">14:30 UTC</time>. Checks run every 5 minutes.</span>' +
      MAINTENANCE +
      services({}) +
      HISTORY,
    inner: { history: { columns: HISTORY_COLUMNS, rows: HISTORY_ROWS } },
  },
  {
    name: 'Outage with an incident',
    tag: 'cf-status-page',
    settings: {
      eyebrow: 'Cloud platform',
      heading: 'Service status',
      summary: '1 service is down and 1 service is degraded. Running workloads are not affected.',
    },
    html:
      notice(
        'incident',
        'Project requests are failing',
        'Identified',
        '14:05 UTC',
        'You cannot create or change projects. Engineers are rolling back a database change. Next update by 15:15 UTC.',
        '2026-10-30T14:05:00Z',
      ) + services({ 'Project requests': 'Outage', Approvals: 'Degraded' }),
  },
  {
    name: 'Maintenance in progress, level 2',
    tag: 'cf-status-page',
    settings: {
      heading: 'Service status',
      headingLevel: 2,
      summary: 'The work ends by 18:00 UTC. Services that are not listed as Maintenance work as usual.',
    },
    html:
      notice(
        'maintenance',
        'Cloud VPN gateway upgrade',
        'In progress',
        'Today, 15:00 to 18:00 UTC',
        'Connections to on-premises systems may drop once. They reconnect on their own.',
      ) + services({ 'Cloud VPN': 'Maintenance' }),
  },
];
