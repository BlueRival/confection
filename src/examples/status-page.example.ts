import type { Example, SampleValue } from '../../spec-support/sample.ts';

const SERVICES: readonly (readonly [string, string])[] = [
  ['Project requests', 'Create and manage projects.'],
  ['Approvals', 'Review and approve requests.'],
  ['Containers hosting', 'Run containers for applications.'],
  ['Cloud VPN', 'Connect projects to on-premises networks.'],
];
const services = (states: Readonly<Record<string, string>>): string =>
  `<cf-key-value-list variant="bordered">${SERVICES.map(
    ([name, text]) =>
      `<cf-key-value-list-row label="${name}"><div class="cf-cluster cf-cluster--between cf-cluster--nowrap"><span>${text}</span><cf-status state="${states[name] ?? 'operational'}"></cf-status></div></cf-key-value-list-row>`,
  ).join('')}</cf-key-value-list>`;
const top = (lead: string): string => `<div class="cf-stack">
    <p class="cf-eyebrow-label">Cloud platform</p>
    <h1 class="cf-page-title">Service status</h1>
    <p class="cf-body-text">${lead}</p>
  </div>`;
// What went wrong in the 90 days that end on October 30, 2026. Every other minute was operational.
const INCIDENTS = [
  { start: '2026-08-18T09:40Z', end: '2026-08-18T11:05Z', status: 'degraded', note: 'Slow starts for new projects.' },
  { start: '2026-09-08T02:10Z', end: '2026-09-08T04:25Z', status: 'outage', note: 'Regional network fault.' },
  { start: '2026-10-14T14:05Z', end: '2026-10-14T15:20Z', status: 'degraded', note: 'Elevated error rate.' },
];
const history = (id: string, name: string, state: string, uptime: string): string =>
  `<section class="cf-stack cf-stack--tight"><div class="cf-cluster cf-cluster--between"><h3 class="cf-heading cf-heading--title-md">${name}</h3><div class="cf-cluster"><span class="cf-caption-text">${uptime} in 90 days</span><cf-status state="${state}"></cf-status></div></div><cf-status-strip hide-legend hide-table data-inner="${id}"></cf-status-strip></section>`;
const strip = (name: string, data: readonly SampleValue[]): Record<string, SampleValue> => ({
  label: `${name}, status for the last 90 days`,
  start: '2026-08-02',
  end: '2026-10-30',
  finest: 'hour',
  data: [...data],
});

export const example: Example = {
  title: 'Status page',
  group: 'Pages',
  description:
    'A page that says whether each service works now, what is wrong, and how the last 90 days went. The answer comes first, as a strong `callout` in the color of the state. Under it, a `grid` holds the open incidents and the planned work as `card`s, each with a `tag` for its stage. The services are a `key-value-list` with a `status` on each row. The history is a `status-strip` of the days: one for each service, under one legend, or one strip and a `table` of the numbers. Use the same words for a state everywhere on the page.',
  samples: [
    {
      name: 'Four services, with the last 90 days of each',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  <header class="cf-stack"><h1 class="cf-page-title">Parcel desk status</h1><cf-callout variant="warning" strong heading="Label printing is slow"><p>Labels take up to 2 minutes. All other services work. Next update at 15:15 UTC.</p></cf-callout></header>
  <section class="cf-stack cf-stack--loose">
    <div class="cf-stack cf-stack--tight"><h2 class="cf-section-heading">The last 90 days</h2><cf-status-strip legend-only></cf-status-strip><p class="cf-caption-text">The shorter a block, the worse the day was. A block in the middle is planned maintenance. Choose a day to see its hours.</p></div>
    ${history('web', 'Website', 'operational', '99.98%')}${history('tracking', 'Tracking', 'operational', '99.62%')}${history('labels', 'Label printing', 'degraded', '99.96%')}${history('messages', 'Messages to customers', 'operational', '100%')}
  </section>
  <section class="cf-stack"><h2 class="cf-section-heading">What happened</h2><cf-timeline><cf-timeline-event heading="Label printing is slow" time="Today, 14:05 UTC" datetime="2026-10-30T14:05" status="warning">A printer queue is full. We add more machines.</cf-timeline-event><cf-timeline-event heading="New label printers" time="October 3, 2026, 22:00 to 02:00 UTC" datetime="2026-10-03" status="info">Planned maintenance. No labels were printed for 4 hours.</cf-timeline-event><cf-timeline-event heading="Tracking was down for 2 hours" time="September 8, 2026" datetime="2026-09-08" status="error">A network fault in one region. <a class="cf-link" href="#report">Read the report</a></cf-timeline-event><cf-timeline-event heading="The website was slow for 25 minutes" time="August 18, 2026" datetime="2026-08-18" status="warning">Too many visitors after a sale. We doubled the servers.</cf-timeline-event></cf-timeline></section>
</div></div>`,
      inner: {
        web: strip('Website', [{ start: '2026-08-18T09:40Z', end: '2026-08-18T10:05Z', status: 'degraded', note: 'Slow pages.' }]),
        tracking: strip('Tracking', [
          { start: '2026-09-08T02:10Z', end: '2026-09-08T04:25Z', status: 'outage', note: 'Network fault.' },
          { start: '2026-09-08T04:25Z', end: '2026-09-08T10:25Z', status: 'partial', note: 'Regions came back one by one.' },
        ]),
        labels: strip('Label printing', [
          { start: '2026-10-03T22:00Z', end: '2026-10-04T02:00Z', status: 'maintenance', note: 'New printers.' },
          { start: '2026-10-30T14:05Z', status: 'degraded', note: 'A printer queue is full.' },
        ]),
        messages: strip('Messages to customers', []),
      },
    },
    {
      name: 'Everything works, and work is planned',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  ${top('Checked at <time datetime="2026-10-30T14:30:00Z">14:30 UTC</time>. Checks run every 5 minutes.')}
  <cf-callout variant="success" strong heading="All systems are operational"><p>No incidents are open. Planned maintenance is listed below.</p></cf-callout>
  <div class="cf-grid cf-grid--cols-2 cf-grid--loose">
    <section class="cf-stack"><h2 class="cf-section-heading">Active incidents</h2><p class="cf-body-text">No active incidents.</p></section>
    <section class="cf-stack">
      <h2 class="cf-section-heading">Planned maintenance</h2>
      <cf-card heading="Portal database upgrade" meta="Saturday, November 14, 2026, 6:00 to 9:00 a.m. UTC">
        <p>The portal and the request form are unavailable. Running workloads are not affected.</p>
        <div slot="footer" class="cf-cluster cf-cluster--between"><cf-tag tone="info" mark="tone" label="Scheduled"></cf-tag><a class="cf-link" href="#notice">Read the maintenance notice</a></div>
      </cf-card>
    </section>
  </div>
  <section class="cf-stack"><h2 class="cf-section-heading">Services</h2>${services({})}</section>
  <section class="cf-stack">
    <h2 class="cf-section-heading">Past 90 days</h2>
    <cf-status-strip data-inner="days" label="Project requests, status for the past 90 days"></cf-status-strip>
    <cf-table data-inner="history" stacked caption="Uptime and incidents by service, past 90 days" label="Past 90 days, scrollable"></cf-table>
    <a class="cf-link" href="#incident-history">View every incident from the past 90 days</a>
  </section>
</div></div>`,
      inner: {
        days: { start: '2026-08-02', end: '2026-10-30', finest: 'hour', data: INCIDENTS },
        history: {
          columns: [{ label: 'Service' }, { label: 'Uptime', numeric: true }, { label: 'Incidents', numeric: true }],
          rows: [
            ['Project requests', '99.71%', '3'],
            ['Approvals', '99.93%', '1'],
            ['Containers hosting', '99.88%', '2'],
            ['Cloud VPN', '99.97%', '1'],
          ],
        },
      },
    },
    {
      name: 'One service is down',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  ${top('Checked at <time datetime="2026-10-30T14:35:00Z">14:35 UTC</time>. Checks run every 5 minutes.')}
  <cf-callout variant="error" strong heading="Project requests are down"><p>1 service is down and 1 service is degraded. Running workloads are not affected.</p></cf-callout>
  <section class="cf-stack">
    <h2 class="cf-section-heading">Active incidents</h2>
    <cf-card heading="Project requests are failing" meta="Since 14:05 UTC">
      <p>You cannot create or change projects. Engineers are rolling back a database change. Next update by 15:15 UTC.</p>
      <div slot="footer" class="cf-cluster cf-cluster--between"><cf-tag mark="tone" tone="warning" label="Identified"></cf-tag><a class="cf-link" href="#incident">Read the incident notice</a></div>
    </cf-card>
  </section>
  <section class="cf-stack"><h2 class="cf-section-heading">Services</h2>${services({ 'Project requests': 'outage', Approvals: 'degraded' })}</section>
</div></div>`,
    },
  ],
};
