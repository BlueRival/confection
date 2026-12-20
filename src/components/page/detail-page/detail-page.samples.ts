import type { Sample } from '../../../../spec-support/sample.ts';

const row = (label: string, value: string): string => `<cf-key-value-list-row label="${label}">${value}</cf-key-value-list-row>`;
const breadcrumb =
  '<cf-breadcrumb slot="breadcrumb"><cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item><cf-breadcrumb-item href="#projects">Projects</cf-breadcrumb-item><cf-breadcrumb-item>records-storefront-prod</cf-breadcrumb-item></cf-breadcrumb>';
const summary = `<cf-key-value-list slot="summary" variant="inline">${row('Environment', 'Production')}${row('Created', 'September 30, 2026')}${row('Project number', '483517844487')}</cf-key-value-list>`;
const details = `<cf-detail-panel heading="Project details"><cf-key-value-list variant="bordered">${row('Project ID', 'records-storefront-prod')}${row('Team', 'Records team')}${row('Region', 'central-1')}</cf-key-value-list></cf-detail-panel>`;
const budget =
  '<cf-detail-panel heading="Budget for October 2026"><cf-progress-bar label="Spend this month" value="48200" max="60000" value-text="$48,200 of $60,000"></cf-progress-bar></cf-detail-panel>';
const activity =
  '<cf-detail-panel heading="Activity history"><cf-activity-item time="October 28, 2026">Elena Ruiz changed the monthly budget.</cf-activity-item><cf-activity-item time="October 22, 2026">Marcus Webb deployed a new revision.</cf-activity-item></cf-detail-panel>';
const tabs = (inner: string): string => `<cf-tabs label="Project sections">${inner}</cf-tabs>`;

export const samples: readonly Sample[] = [
  {
    name: 'Tabs, actions, and summary',
    tag: 'cf-detail-page',
    settings: { eyebrow: 'Records team', heading: 'records-storefront-prod', status: 'Healthy', statusVariant: 'success' },
    html:
      breadcrumb +
      '<cf-button slot="actions" icon-start="edit">Edit budget</cf-button>' +
      summary +
      tabs(
        `<cf-tabs-panel label="Overview">${details}${budget}</cf-tabs-panel><cf-tabs-panel label="Budget">${budget}</cf-tabs-panel><cf-tabs-panel label="Activity">${activity}</cf-tabs-panel>`,
      ),
  },
  {
    name: 'Opens on the Activity tab, with a message',
    tag: 'cf-detail-page',
    settings: { eyebrow: 'Records team', heading: 'records-storefront-test', status: 'Warning', statusVariant: 'warning', tab: 1 },
    html:
      '<cf-alert-banner slot="message" variant="success" live>The export of project details is ready.</cf-alert-banner>' +
      tabs(`<cf-tabs-panel label="Overview">${details}</cf-tabs-panel><cf-tabs-panel label="Activity">${activity}</cf-tabs-panel>`),
  },
  {
    name: 'No tabs, level 2 heading',
    tag: 'cf-detail-page',
    settings: { heading: 'billing-orders-api-dev', headingLevel: 2, status: 'Archived' },
    html: summary + details + budget,
  },
];
