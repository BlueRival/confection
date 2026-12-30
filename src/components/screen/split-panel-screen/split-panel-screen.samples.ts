import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Panel open beside the table',
    tag: 'cf-split-panel-screen',
    settings: { label: 'Projects and details', open: true, panelHeading: 'storefront-prod', backLabel: 'Back to projects' },
    html: '<cf-table stacked label="Projects, with the spend this month. Select a project name to show its details." data-inner="projects"><cf-split-panel-trigger slot="project-storefront-prod" expanded>storefront-prod</cf-split-panel-trigger><cf-split-panel-trigger slot="project-records-dev">records-dev</cf-split-panel-trigger><cf-split-panel-trigger slot="project-booking-portal-prod">booking-portal-prod</cf-split-panel-trigger><cf-split-panel-trigger slot="project-phone-line-prod">phone-line-prod</cf-split-panel-trigger><cf-split-panel-trigger slot="project-records-lake-prod">records-lake-prod</cf-split-panel-trigger></cf-table><cf-progress-bar slot="panel" measure label="Spent this month" value-text="$48,200 of $60,000" value="80"></cf-progress-bar><cf-key-value-list slot="panel" variant="bordered"><cf-key-value-list-row label="Team">Storefront team</cf-key-value-list-row><cf-key-value-list-row label="Environment">Production</cf-key-value-list-row><cf-key-value-list-row label="Region">Region one</cf-key-value-list-row><cf-key-value-list-row label="Open findings">2</cf-key-value-list-row></cf-key-value-list>',
    inner: {
      projects: {
        columns: [{ label: 'Project' }, { label: 'Environment' }, { label: 'Spent this month' }, { label: 'Budget' }],
        rows: [
          [{ slot: 'project-storefront-prod' }, 'Production', '$48,200', { text: 'On budget', tone: 'success' }],
          [{ slot: 'project-records-dev' }, 'Development', '$2,480', { text: 'On budget', tone: 'success' }],
          [{ slot: 'project-booking-portal-prod' }, 'Production', '$71,900', { text: 'Near budget limit', tone: 'warning' }],
          [{ slot: 'project-phone-line-prod' }, 'Production', '$31,750', { text: 'Over budget', tone: 'error' }],
          [{ slot: 'project-records-lake-prod' }, 'Production', '$22,400', { text: 'On budget', tone: 'success' }],
        ],
      },
    },
  },
  {
    name: 'Panel closed',
    tag: 'cf-split-panel-screen',
    settings: { label: 'Projects and details', open: false },
    html: '<cf-table stacked label="Projects, with the spend this month. Select a project name to show its details." data-inner="projects"><cf-split-panel-trigger slot="project-storefront-prod">storefront-prod</cf-split-panel-trigger><cf-split-panel-trigger slot="project-records-dev">records-dev</cf-split-panel-trigger><cf-split-panel-trigger slot="project-booking-portal-prod">booking-portal-prod</cf-split-panel-trigger><cf-split-panel-trigger slot="project-phone-line-prod">phone-line-prod</cf-split-panel-trigger><cf-split-panel-trigger slot="project-records-lake-prod">records-lake-prod</cf-split-panel-trigger></cf-table>',
    inner: {
      projects: {
        columns: [{ label: 'Project' }, { label: 'Environment' }, { label: 'Spent this month' }, { label: 'Budget' }],
        rows: [
          [{ slot: 'project-storefront-prod' }, 'Production', '$48,200', { text: 'On budget', tone: 'success' }],
          [{ slot: 'project-records-dev' }, 'Development', '$2,480', { text: 'On budget', tone: 'success' }],
          [{ slot: 'project-booking-portal-prod' }, 'Production', '$71,900', { text: 'Near budget limit', tone: 'warning' }],
          [{ slot: 'project-phone-line-prod' }, 'Production', '$31,750', { text: 'Over budget', tone: 'error' }],
          [{ slot: 'project-records-lake-prod' }, 'Production', '$22,400', { text: 'On budget', tone: 'success' }],
        ],
      },
    },
  },
  {
    name: 'Panel at the bottom, wide',
    tag: 'cf-split-panel-screen',
    settings: { label: 'Projects and details', variant: 'bottom', open: true, size: 50, panelHeading: 'booking-portal-prod' },
    html: '<cf-table stacked label="Projects, with the spend this month. Select a project name to show its details." data-inner="projects"><cf-split-panel-trigger slot="project-storefront-prod">storefront-prod</cf-split-panel-trigger><cf-split-panel-trigger slot="project-records-dev">records-dev</cf-split-panel-trigger><cf-split-panel-trigger slot="project-booking-portal-prod">booking-portal-prod</cf-split-panel-trigger><cf-split-panel-trigger slot="project-phone-line-prod">phone-line-prod</cf-split-panel-trigger><cf-split-panel-trigger slot="project-records-lake-prod">records-lake-prod</cf-split-panel-trigger></cf-table><cf-progress-bar slot="panel" measure label="Spent this month" value-text="$71,900 of $75,000" value="96" variant="warning"></cf-progress-bar><cf-key-value-list slot="panel" variant="bordered"><cf-key-value-list-row label="Team">Operations team</cf-key-value-list-row><cf-key-value-list-row label="Environment">Production</cf-key-value-list-row><cf-key-value-list-row label="Region">Region one</cf-key-value-list-row><cf-key-value-list-row label="Open findings">5</cf-key-value-list-row></cf-key-value-list>',
    inner: {
      projects: {
        columns: [{ label: 'Project' }, { label: 'Environment' }, { label: 'Spent this month' }, { label: 'Budget' }],
        rows: [
          [{ slot: 'project-storefront-prod' }, 'Production', '$48,200', { text: 'On budget', tone: 'success' }],
          [{ slot: 'project-records-dev' }, 'Development', '$2,480', { text: 'On budget', tone: 'success' }],
          [{ slot: 'project-booking-portal-prod' }, 'Production', '$71,900', { text: 'Near budget limit', tone: 'warning' }],
          [{ slot: 'project-phone-line-prod' }, 'Production', '$31,750', { text: 'Over budget', tone: 'error' }],
          [{ slot: 'project-records-lake-prod' }, 'Production', '$22,400', { text: 'On budget', tone: 'success' }],
        ],
      },
    },
  },
];
