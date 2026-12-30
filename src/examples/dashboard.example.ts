import type { Example } from '../../spec-support/sample.ts';

interface Card {
  readonly heading: string;
  readonly updated: string;
  readonly message: string;
  readonly body: string;
  readonly link: string;
}

const card = ({ heading, updated, message, body, link }: Card): string => `<cf-card heading="${heading}" heading-level="2" meta="Updated ${updated}">
    <div class="cf-stack">
      <p class="cf-body-text"><strong>${message}</strong></p>
      ${body}
    </div>
    <a slot="footer" class="cf-link" href="#report">${link}</a>
  </cf-card>`;
const bar = (label: string, value: number, max: number, text: string, variant: string): string =>
  `<cf-progress-bar label="${label}" value="${value}" max="${max}" value-text="${text}" variant="${variant}" size="sm"></cf-progress-bar>`;
const header = (heading: string, controls: string): string => `<header class="cf-cluster cf-cluster--between">
    <div class="cf-stack cf-stack--tight"><p class="cf-eyebrow-label">Platform team</p><h1 class="cf-page-title">${heading}</h1></div>
    ${controls}
  </header>`;
const FINDINGS = card({
  heading: 'Open security findings',
  updated: 'October 30, 2026, 6:12 a.m. UTC',
  message: '13 of 47 open findings are critical or high.',
  body: [
    bar('Critical', 2, 47, '2 findings', 'error'),
    bar('High', 11, 47, '11 findings', 'error'),
    bar('Medium', 21, 47, '21 findings', 'default'),
    bar('Low', 13, 47, '13 findings', 'default'),
  ].join(''),
  link: 'Review findings',
});
const SPEND = card({
  heading: 'Spend by team',
  updated: 'October 30, 2026, 6:00 a.m. UTC',
  message: 'Operations team is $4,750 over its October budget.',
  body: '<cf-table data-inner="spend" label="Spend by team, October 2026" compact></cf-table>',
  link: 'View the cost report',
});
const SPEND_ROWS = {
  columns: [{ label: 'Team' }, { label: 'Spend', numeric: true }, { label: 'Budget', numeric: true }, { label: 'Status' }],
  rows: [
    ['Data team', '$98,430', '$105,000', { text: 'Near the limit', tone: 'warning' }],
    ['Operations team', '$82,750', '$78,000', { text: 'Over budget', tone: 'error' }],
    ['Records team', '$74,200', '$90,000', { text: 'On track', tone: 'success' }],
    ['Storefront team', '$61,980', '$80,000', { text: 'On track', tone: 'success' }],
  ],
};

export const example: Example = {
  title: 'Dashboard',
  group: 'Screens',
  description:
    'The state of one thing at a glance: a few key figures, then cards that each answer one question and link to the report behind it. The top is a `cluster` of the `page-title` and the controls of the page. The key figures are a `metric-strip`. The cards stand in `grid`s with a side column, so that a wide card and a narrow one share a row. Each `card` says in its `meta` when its data was updated, opens with the one sentence the reader needs, and ends with a link in its footer.',
  samples: [
    {
      name: 'Key figures and four cards',
      html: `<div class="cf-stack cf-stack--loose">
  ${header('Platform overview, October 2026', '<cf-button variant="secondary" icon-start="download">Export</cf-button>')}
  <cf-metric-strip period="October 2026, compared with the month before">
    <cf-stat-block label="Active projects" value="1,284" delta="47" direction="increase" sentiment="positive" context="vs. September"></cf-stat-block>
    <cf-stat-block label="Monthly cloud spend" value="$412K" delta="$9K" direction="decrease" sentiment="positive" context="vs. September"></cf-stat-block>
    <cf-stat-block label="Open security findings" value="47" delta="3" direction="increase" sentiment="negative" context="vs. September"></cf-stat-block>
    <cf-stat-block label="Projects over budget" value="4"></cf-stat-block>
  </cf-metric-strip>
  <div class="cf-grid cf-grid--side-end">
  ${SPEND}
  ${FINDINGS}
  </div>
  <div class="cf-grid cf-grid--side-start">
  ${card({
    heading: 'Project requests',
    updated: 'October 30, 2026, 7:45 a.m. UTC',
    message: '9 requests wait for approval.',
    body: '<div class="cf-grid cf-grid--cols-2"><cf-stat-block label="Waiting for approval" value="9"></cf-stat-block><cf-stat-block label="Approved in October" value="63"></cf-stat-block><cf-stat-block label="Declined in October" value="2"></cf-stat-block><cf-stat-block label="Days to approve" value="1.8"></cf-stat-block></div>',
    link: 'Open the queue',
  })}
  ${card({
    heading: 'Landing zone compliance',
    updated: 'October 30, 2026, 5:30 a.m. UTC',
    message: '103 of 1,284 projects miss at least 1 baseline control.',
    body: [
      bar('Audit logging enabled', 1262, 1284, '1,262 of 1,284', 'success'),
      bar('Organization policies applied', 1219, 1284, '1,219 of 1,284', 'success'),
      bar('Network baseline met', 1181, 1284, '1,181 of 1,284', 'success'),
    ].join(''),
    link: 'See which controls fail',
  })}
  </div>
</div>`,
      inner: { spend: SPEND_ROWS },
    },
    {
      name: 'Two cards without key figures',
      html: `<div class="cf-stack cf-stack--loose">
  ${header('Security overview, October 2026', '')}
  <div class="cf-grid cf-grid--cols-2">
  ${FINDINGS}
  ${card({
    heading: 'Access reviews',
    updated: 'October 30, 2026, 6:30 a.m. UTC',
    message: '2 of 19 business units have not finished the review of October.',
    body: bar('Reviews finished', 17, 19, '17 of 19', 'default'),
    link: 'See the reviews',
  })}
  </div>
</div>`,
    },
  ],
};
