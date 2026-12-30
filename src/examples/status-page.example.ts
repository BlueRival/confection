import type { Example } from '../../spec-support/sample.ts';

const SERVICES: readonly (readonly [string, string])[] = [
  ['Project requests', 'Create and manage projects.'],
  ['Approvals', 'Review and approve requests.'],
  ['Containers hosting', 'Run containers for applications.'],
  ['Cloud VPN', 'Connect projects to on-premises networks.'],
];
const services = (states: Readonly<Record<string, string>>): string =>
  `<cf-key-value-list variant="bordered">${SERVICES.map(
    ([name, text]) =>
      `<cf-key-value-list-row label="${name}"><div class="cf-cluster cf-cluster--between cf-cluster--nowrap"><span>${text}</span><cf-status form="pill" state="${states[name] ?? 'operational'}"></cf-status></div></cf-key-value-list-row>`,
  ).join('')}</cf-key-value-list>`;
const top = (lead: string): string => `<div class="cf-stack">
    <p class="cf-eyebrow-label">Cloud platform</p>
    <h1 class="cf-page-title">Service status</h1>
    <p class="cf-body-text">${lead}</p>
  </div>`;
// 90 days that end on October 30, 2026, with the status of each day.
const START = Date.UTC(2026, 7, 2);
const INCIDENTS: Readonly<Record<number, readonly [string, string]>> = {
  16: ['degraded', 'Slow starts for new projects, 09:40 to 11:05 UTC.'],
  37: ['outage', 'Regional network fault, 02:10 to 04:25 UTC.'],
  73: ['degraded', 'Elevated error rate, 14:05 to 15:20 UTC.'],
};
const DAYS = Array.from({ length: 90 }, (_, index) => {
  const [status, note] = INCIDENTS[index] ?? ['operational', ''];
  return { label: new Date(START + index * 86400000).toISOString().slice(0, 10), status, note };
});

export const example: Example = {
  title: 'Status page',
  group: 'Pages',
  description:
    'A page that says whether each service works now, what is wrong, and how the last 90 days went. The answer comes first, as a strong `callout` in the color of the state. Under it, a `grid` holds the open incidents and the planned work as `card`s, each with a `status` pill. The services are a `key-value-list` with a `status` pill on each row. The history is a `status-strip` of the days and a `table` of the numbers. Use the same words for a state everywhere on the page.',
  samples: [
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
        <div slot="footer" class="cf-cluster cf-cluster--between"><cf-status form="pill" state="maintenance" label="Scheduled"></cf-status><a class="cf-link" href="#notice">Read the maintenance notice</a></div>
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
        days: { data: DAYS },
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
      <div slot="footer" class="cf-cluster cf-cluster--between"><cf-status form="pill" tone="warning" label="Identified"></cf-status><a class="cf-link" href="#incident">Read the incident notice</a></div>
    </cf-card>
  </section>
  <section class="cf-stack"><h2 class="cf-section-heading">Services</h2>${services({ 'Project requests': 'outage', Approvals: 'degraded' })}</section>
</div></div>`,
    },
  ],
};
