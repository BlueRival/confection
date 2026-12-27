import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Key figures and cards',
    tag: 'cf-dashboard',
    settings: { eyebrow: 'Platform team', heading: 'Platform overview, October 2026' },
    html: '<cf-metric-strip slot="metrics" data-inner="metrics" period="October 2026, compared with the month before"></cf-metric-strip><cf-dashboard-card span="8" heading="Spend by team" freshness="Updated October 30, 2026, 6:00 a.m. UTC." message="Operations team is $4,750 over its October budget." link-label="View the cost report" link-href="#report"><cf-data-table data-inner="spend" caption="Spend by team, October 2026" hide-caption density="compact"></cf-data-table></cf-dashboard-card><cf-dashboard-card span="4" heading="Open security findings" freshness="Updated October 30, 2026, 6:12 a.m. UTC." message="13 of 47 open findings are critical or high." link-label="Review findings" link-href="#report"><cf-progress-bar label="Critical" value="2" max="47" value-text="2 findings" variant="error" size="sm"></cf-progress-bar><cf-progress-bar label="High" value="11" max="47" value-text="11 findings" variant="error" size="sm"></cf-progress-bar><cf-progress-bar label="Medium" value="21" max="47" value-text="21 findings" variant="error" size="sm"></cf-progress-bar><cf-progress-bar label="Low" value="13" max="47" value-text="13 findings" variant="error" size="sm"></cf-progress-bar></cf-dashboard-card><cf-dashboard-card span="4" columns="2" heading="Project requests" freshness="Updated October 30, 2026, 7:45 a.m. UTC." message="9 requests wait for approval." link-label="Open the queue" link-href="#report"><cf-stat-block label="Waiting for approval" value="9"></cf-stat-block><cf-stat-block label="Approved in October" value="63"></cf-stat-block><cf-stat-block label="Declined in October" value="2"></cf-stat-block><cf-stat-block label="Days to approve" value="1.8"></cf-stat-block></cf-dashboard-card><cf-dashboard-card span="8" heading="Landing zone compliance" freshness="Updated October 30, 2026, 5:30 a.m. UTC." message="103 of 1,284 projects miss at least 1 baseline control." link-label="See which controls fail" link-href="#report"><cf-progress-bar label="Audit logging enabled" value="1262" max="1284" value-text="1,262 of 1,284" variant="success" size="sm"></cf-progress-bar><cf-progress-bar label="Organization policies applied" value="1219" max="1284" value-text="1,219 of 1,284" variant="success" size="sm"></cf-progress-bar><cf-progress-bar label="Network baseline met" value="1181" max="1284" value-text="1,181 of 1,284" variant="success" size="sm"></cf-progress-bar></cf-dashboard-card>',
    inner: {
      metrics: {
        items: [
          { label: 'Active projects', value: '1,284', direction: 'increase', sentiment: 'positive', delta: '47', context: 'vs. September' },
          { label: 'Monthly cloud spend', value: '$412K', direction: 'decrease', sentiment: 'positive', delta: '$9K', context: 'vs. September' },
          { label: 'Open security findings', value: '47', direction: 'increase', sentiment: 'negative', delta: '3', context: 'vs. September' },
          { label: 'Projects over budget', value: '4', direction: 'none' },
        ],
      },
      spend: {
        columns: [
          { key: 'team', label: 'Team', sortable: true },
          { key: 'spend', label: 'Spend', sortable: true, numeric: true },
          { key: 'budget', label: 'Budget', sortable: true, numeric: true },
          { key: 'status', label: 'Status' },
        ],
        rows: [
          { id: 't1', team: 'Data team', spend: '$98,430', budget: '$105,000', status: 'Near the limit' },
          { id: 't2', team: 'Operations team', spend: '$82,750', budget: '$78,000', status: 'Over budget' },
          { id: 't3', team: 'Records team', spend: '$74,200', budget: '$90,000', status: 'On track' },
          { id: 't4', team: 'Storefront team', spend: '$61,980', budget: '$80,000', status: 'On track' },
          { id: 't5', team: 'Platform team', spend: '$41,300', budget: '$55,000', status: 'On track' },
        ],
      },
    },
  },
  {
    name: 'Cards without key figures',
    tag: 'cf-dashboard',
    settings: { heading: 'Requests and findings', headingLevel: 2 },
    html: '<cf-dashboard-card span="6" heading="Project requests" freshness="Updated October 30, 2026, 7:45 a.m. UTC." message="9 requests wait for approval." columns="2"><cf-stat-block label="Waiting for approval" value="9"></cf-stat-block><cf-stat-block label="Approved in October" value="63"></cf-stat-block></cf-dashboard-card><cf-dashboard-card span="6" heading="Open security findings" freshness="Updated October 30, 2026, 6:12 a.m. UTC." message="13 of 47 open findings are critical or high." link-label="Review findings" link-href="#report"><cf-progress-bar label="Critical" value="2" max="47" value-text="2 findings" variant="error" size="sm"></cf-progress-bar><cf-progress-bar label="High" value="11" max="47" value-text="11 findings" variant="error" size="sm"></cf-progress-bar><cf-progress-bar label="Medium" value="21" max="47" value-text="21 findings" variant="error" size="sm"></cf-progress-bar><cf-progress-bar label="Low" value="13" max="47" value-text="13 findings" variant="error" size="sm"></cf-progress-bar></cf-dashboard-card>',
  },
  {
    name: 'With an export button and a full-width table',
    tag: 'cf-dashboard',
    settings: { eyebrow: 'Cost reports', heading: 'Spend by team' },
    html: '<cf-button slot="controls" variant="secondary" icon-start="download">Export PDF</cf-button><cf-dashboard-card span="12" heading="Spend by team" freshness="Updated October 30, 2026, 6:00 a.m. UTC." message="Operations team is $4,750 over its October budget." link-label="View the cost report" link-href="#report"><cf-data-table data-inner="spend" caption="Spend by team, October 2026" hide-caption density="compact"></cf-data-table></cf-dashboard-card>',
    inner: {
      spend: {
        columns: [
          { key: 'team', label: 'Team', sortable: true },
          { key: 'spend', label: 'Spend', sortable: true, numeric: true },
          { key: 'budget', label: 'Budget', sortable: true, numeric: true },
          { key: 'status', label: 'Status' },
        ],
        rows: [
          { id: 't1', team: 'Data team', spend: '$98,430', budget: '$105,000', status: 'Near the limit' },
          { id: 't2', team: 'Operations team', spend: '$82,750', budget: '$78,000', status: 'Over budget' },
          { id: 't3', team: 'Records team', spend: '$74,200', budget: '$90,000', status: 'On track' },
          { id: 't4', team: 'Storefront team', spend: '$61,980', budget: '$80,000', status: 'On track' },
          { id: 't5', team: 'Platform team', spend: '$41,300', budget: '$55,000', status: 'On track' },
        ],
      },
    },
  },
];
