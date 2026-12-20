import type { Sample } from '../../../../spec-support/sample.ts';

const section = (heading: string, body: string, wide = false): string =>
  `<cf-access-explainer-section heading="${heading}"${wide ? ' wide' : ''}>${body}</cf-access-explainer-section>`;
const requirements =
  '<cf-unordered-list><li>A company sign-in. Contractors need a sponsor.</li><li>Your manager agrees that you need the access.</li><li>The annual security awareness training is complete.</li></cf-unordered-list>';
const steps =
  '<cf-process-list><cf-process-list-step heading="Find the access group for the project.">The Access tab of the project names the viewer, contributor, and owner groups.</cf-process-list-step><cf-process-list-step heading="Select Request access.">Choose the group for the level you need.</cf-process-list-step><cf-process-list-step heading="Wait for approval.">Members of the project owner group approve or return the request.</cf-process-list-step></cf-process-list>';
const help =
  '<cf-key-value-list variant="bordered"><cf-key-value-list-row label="Contact">The platform support team</cf-key-value-list-row><cf-key-value-list-row label="Office hours">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row><cf-key-value-list-row label="Response time">Within 1 business day</cf-key-value-list-row></cf-key-value-list>';
const breadcrumb = (title: string): string =>
  `<cf-breadcrumb slot="breadcrumb"><cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item><cf-breadcrumb-item href="#guides">Guides</cf-breadcrumb-item><cf-breadcrumb-item>${title}</cf-breadcrumb-item></cf-breadcrumb>`;

export const samples: readonly Sample[] = [
  {
    name: 'With contents, breadcrumb, and action',
    tag: 'cf-access-explainer-page',
    settings: {
      eyebrow: 'Cloud platform',
      heading: 'Who can use the storefront project',
      summary:
        'Employees and contractors can get access to a project through its access group. Access always goes to a group and never to an individual account.',
      reviewed: 'October 20, 2026',
      showContents: true,
    },
    html: [
      breadcrumb('Who can use the storefront project'),
      '<cf-button slot="actions" icon-start="lock" href="#request">Request access</cf-button>',
      section('Before you ask', requirements),
      section('How to request access', steps),
      section('Get help', help),
    ].join(''),
  },
  {
    name: 'Without contents, level 2 heading',
    tag: 'cf-access-explainer-page',
    settings: {
      heading: 'Who can use the budget alerts',
      headingLevel: 2,
      summary: 'Project owner groups and budget analysts receive the alerts.',
      reviewed: 'November 3, 2026',
    },
    html: [section('Before you ask', requirements), section('Get help', help)].join(''),
  },
  {
    name: 'Wide section and callout',
    tag: 'cf-access-explainer-page',
    settings: {
      eyebrow: 'Cloud platform',
      heading: 'Who can use the records workspace',
      summary: 'Each level has its own approvers.',
      reviewed: 'September 14, 2026',
      showContents: true,
    },
    html: [
      '<cf-button slot="actions" href="#request">Request access</cf-button>',
      section(
        'Access levels',
        '<cf-key-value-list variant="bordered"><cf-key-value-list-row label="Viewer">See spending and logs. Cannot change anything.</cf-key-value-list-row><cf-key-value-list-row label="Contributor">Deploy and change the application.</cf-key-value-list-row><cf-key-value-list-row label="Owner">Approve access requests and renew access every 90 days.</cf-key-value-list-row></cf-key-value-list>',
        true,
      ),
      section(
        'How to request access',
        steps +
          '<cf-callout variant="brand" heading="How long it takes"><p>Most requests finish within 3 business days. Access ends after 90 days unless the owner renews it.</p></cf-callout>',
      ),
    ].join(''),
  },
];
