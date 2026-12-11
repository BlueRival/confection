import type { Sample } from '../../../../spec-support/sample.ts';

const row = (label: string, value: string): string => `<bx-key-value-list-row label="${label}">${value}</bx-key-value-list-row>`;
const breadcrumb = '<bx-breadcrumb slot="breadcrumb"><bx-breadcrumb-item href="#home">Home</bx-breadcrumb-item><bx-breadcrumb-item href="#projects">Projects</bx-breadcrumb-item><bx-breadcrumb-item>records-storefront-prod</bx-breadcrumb-item></bx-breadcrumb>';
const summary = `<bx-key-value-list slot="summary" variant="inline">${row('Environment', 'Production')}${row('Created', 'September 30, 2026')}${row('Project number', '483517844487')}</bx-key-value-list>`;
const details = `<bx-detail-panel heading="Project details"><bx-key-value-list variant="bordered">${row('Project ID', 'records-storefront-prod')}${row('Team', 'Records team')}${row('Region', 'us-central1')}</bx-key-value-list></bx-detail-panel>`;
const budget = '<bx-detail-panel heading="Budget for October 2026"><bx-progress-bar label="Spend this month" value="48200" max="60000" value-text="$48,200 of $60,000"></bx-progress-bar></bx-detail-panel>';
const activity = '<bx-detail-panel heading="Activity history"><bx-activity-item time="October 28, 2026">Elena Ruiz changed the monthly budget.</bx-activity-item><bx-activity-item time="October 22, 2026">Marcus Webb deployed a new revision.</bx-activity-item></bx-detail-panel>';
const tabs = (inner: string): string => `<bx-tabs label="Project sections">${inner}</bx-tabs>`;

export const samples: readonly Sample[] = [
  {
    name: 'Tabs, actions, and summary',
    tag: 'bx-detail-page',
    settings: { eyebrow: 'Records team', heading: 'records-storefront-prod', status: 'Healthy', statusVariant: 'success' },
    html: breadcrumb + '<bx-button slot="actions" icon-start="edit">Edit budget</bx-button>' + summary + tabs(`<bx-tabs-panel label="Overview">${details}${budget}</bx-tabs-panel><bx-tabs-panel label="Budget">${budget}</bx-tabs-panel><bx-tabs-panel label="Activity">${activity}</bx-tabs-panel>`),
  },
  {
    name: 'Opens on the Activity tab, with a message',
    tag: 'bx-detail-page',
    settings: { eyebrow: 'Records team', heading: 'records-storefront-test', status: 'Warning', statusVariant: 'warning', tab: 1 },
    html: '<bx-alert-banner slot="message" variant="success" live>The export of project details is ready.</bx-alert-banner>' + tabs(`<bx-tabs-panel label="Overview">${details}</bx-tabs-panel><bx-tabs-panel label="Activity">${activity}</bx-tabs-panel>`),
  },
  {
    name: 'No tabs, level 2 heading',
    tag: 'bx-detail-page',
    settings: { heading: 'billing-orders-api-dev', headingLevel: 2, status: 'Archived' },
    html: summary + details + budget,
  },
];
