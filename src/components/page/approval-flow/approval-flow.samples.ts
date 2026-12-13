import type { Sample } from '../../../../spec-support/sample.ts';

const stage = (name: string, detail: string): string => `<bx-approval-stage name="${name}" detail="${detail}"></bx-approval-stage>`;
const SHARED = { number: 'REQ-2026-0412', activityHeading: 'Activity' };

export const samples: readonly Sample[] = [
  {
    name: 'In review, with activity',
    tag: 'bx-approval-flow',
    settings: {
      ...SHARED,
      state: 'In review',
      nextWho: 'Marcus Bell, platform support team, reviews this request.',
      nextWhen: 'By Tuesday, November 3, 2026',
      events: [
        { date: 'October 30, 2026', text: 'The platform support team assigned Marcus Bell as reviewer.' },
        { date: 'October 30, 2026', text: 'Dana Ortiz submitted the request.' },
        { date: 'October 29, 2026', text: 'Dana Ortiz saved a draft.' },
      ],
    },
    html: [stage('Request', 'Submitted October 30, 2026'), stage('Review', 'Marcus Bell is reviewing'), stage('Decision', 'Due November 3, 2026'), stage('Notification', 'Email to dana.ortiz.records@example.test')].join(''),
  },
  {
    name: 'Draft',
    tag: 'bx-approval-flow',
    settings: { ...SHARED, state: 'Draft', nextWho: 'You submit the request. The platform support team starts the review the same business day.', nextWhen: 'No due date for a draft' },
    html: [stage('Request', 'Draft saved October 29, 2026'), stage('Review', 'Starts when you submit'), stage('Decision', 'Within 2 business days of submission'), stage('Notification', 'Email to dana.ortiz.records@example.test')].join(''),
  },
  {
    name: 'Returned, with a summary',
    tag: 'bx-approval-flow',
    settings: { ...SHARED, state: 'Returned', headingLevel: 3, nextWho: 'Dana Ortiz edits the request and submits it again.', nextWhen: 'By Monday, November 16, 2026' },
    html: [
      stage('Request', 'Submitted October 30, 2026'),
      stage('Review', 'Reviewed by Marcus Bell'),
      stage('Decision', 'Returned November 2, 2026'),
      stage('Notification', 'Emailed November 2, 2026'),
      '<bx-card variant="subtle" heading="Request details" heading-level="2"><bx-key-value-list variant="bordered"><bx-key-value-list-row label="Workload">Storefront platform</bx-key-value-list-row><bx-key-value-list-row label="Environment">Test</bx-key-value-list-row><bx-key-value-list-row label="Monthly budget">$12,000</bx-key-value-list-row></bx-key-value-list></bx-card>',
    ].join(''),
  },
];
