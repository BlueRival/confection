import type { Example } from '../../spec-support/sample.ts';

const row = (label: string, value: string): string => `<cf-key-value-list-row label="${label}">${value}</cf-key-value-list-row>`;
const SUMMARY = `<cf-key-value-list variant="inline">${row('Environment', 'Production')}${row('Created', 'September 30, 2026')}${row('Project number', '483517844487')}</cf-key-value-list>`;
const DETAILS = `<cf-card heading="Project details" heading-level="2"><cf-key-value-list variant="bordered">${row('Project ID', 'records-storefront-prod')}${row('Team', 'Records team')}${row('Region', 'central-1')}</cf-key-value-list></cf-card>`;
const BUDGET =
  '<cf-card heading="Budget for October 2026" heading-level="2"><cf-progress-bar label="Spend this month" value="48200" max="60000" value-text="$48,200 of $60,000"></cf-progress-bar></cf-card>';
const HISTORY = `<cf-card heading="Activity history" heading-level="2">
      <cf-timeline>
        <cf-timeline-event heading="Elena Ruiz changed the monthly budget" time="October 28, 2026" datetime="2026-10-28"></cf-timeline-event>
        <cf-timeline-event heading="Marcus Webb deployed a new revision" time="October 22, 2026" datetime="2026-10-22"></cf-timeline-event>
        <cf-timeline-event heading="The project was created" time="September 30, 2026" datetime="2026-09-30"></cf-timeline-event>
      </cf-timeline>
      <a slot="footer" class="cf-link" href="#activity">View all activity</a>
    </cf-card>`;
const header = (heading: string, tone: string, status: string, actions = ''): string => `<header class="cf-cluster cf-cluster--between">
    <div class="cf-stack cf-stack--tight">
      <p class="cf-eyebrow-label">Records team</p>
      <div class="cf-cluster"><h1 class="cf-page-title">${heading}</h1><cf-tag mark="tone" tone="${tone}" label="${status}"></cf-tag></div>
    </div>
    ${actions}
  </header>`;
const BREADCRUMB = `<cf-breadcrumb>
    <cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item><cf-breadcrumb-item href="#projects">Projects</cf-breadcrumb-item><cf-breadcrumb-item>records-storefront-prod</cf-breadcrumb-item>
  </cf-breadcrumb>`;

export const example: Example = {
  title: 'Record page',
  group: 'Pages',
  description:
    'One record in full. Under the `breadcrumb`, a `cluster` holds the name of the record as the `page-title` with its state in a `tag`, and the actions on the record: one primary `button`, and a `dropdown-menu` for the rest. A `key-value-list` of the kind inline gives the key facts. The sections of the record are `tabs`, and each section is a `card` with a `key-value-list`, a `progress-bar`, a table or text. The history of the record is a `timeline`, newest first. The result of an action is an `alert-banner` above the name. A record with few sections shows its cards without tabs.',
  samples: [
    {
      name: 'Tabs, an action and the key facts',
      html: `<div class="cf-stack">
  ${BREADCRUMB}
  ${header('records-storefront-prod', 'success', 'Healthy', '<cf-button icon-start="edit">Edit budget</cf-button>')}
  ${SUMMARY}
  <cf-tabs label="Project sections">
    <cf-tabs-panel label="Overview"><div class="cf-stack">${DETAILS}${BUDGET}</div></cf-tabs-panel>
    <cf-tabs-panel label="Budget">${BUDGET}</cf-tabs-panel>
    <cf-tabs-panel label="Activity">${HISTORY}</cf-tabs-panel>
  </cf-tabs>
</div>`,
    },
    {
      name: 'The history of the record, with the result of an action',
      html: `<div class="cf-stack">
  <cf-alert-banner variant="success" live>The export of project details is ready.</cf-alert-banner>
  ${header('records-storefront-test', 'warning', 'Warning')}
  <cf-tabs label="Project sections" selected="1">
    <cf-tabs-panel label="Overview">${DETAILS}</cf-tabs-panel>
    <cf-tabs-panel label="Activity">${HISTORY}</cf-tabs-panel>
  </cf-tabs>
</div>`,
    },
    {
      name: 'Without tabs',
      html: `<div class="cf-stack">
  ${header('billing-orders-api-dev', 'neutral', 'Archived')}
  ${SUMMARY}
  ${DETAILS}
  ${BUDGET}
</div>`,
    },
  ],
};
