import type { Example } from '../../spec-support/sample.ts';

const section = (id: string, heading: string, body: string): string =>
  `<section class="cf-stack"><h2 id="${id}" class="cf-section-heading">${heading}</h2>${body}</section>`;
const BEFORE = `<cf-unordered-list>
  <li>A company sign-in. Contractors need a sponsor.</li>
  <li>Your manager agrees that you need the access.</li>
  <li>The annual security awareness training is complete.</li>
</cf-unordered-list>`;
const STEPS = `<cf-process-list>
  <cf-process-list-step heading="Find the access group for the project.">The Access tab of the project names the viewer, contributor, and owner groups.</cf-process-list-step>
  <cf-process-list-step heading="Select Request access.">Choose the group for the level you need.</cf-process-list-step>
  <cf-process-list-step heading="Wait for approval.">Members of the project owner group approve or return the request.</cf-process-list-step>
</cf-process-list>
<cf-callout heading="How long it takes"><p>Most requests finish within 3 business days. Access ends after 90 days unless the owner renews it.</p></cf-callout>`;
const HELP = `<cf-key-value-list variant="bordered">
  <cf-key-value-list-row label="Contact">The platform support team</cf-key-value-list-row>
  <cf-key-value-list-row label="Office hours">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>
  <cf-key-value-list-row label="Response time">Within 1 business day</cf-key-value-list-row>
</cf-key-value-list>`;

export const example: Example = {
  title: 'Access page',
  group: 'Pages',
  description:
    'A page that tells a reader who can use a system and how to ask for access. The top is the breadcrumb, an `eyebrow-label`, the `page-title`, a `lead-paragraph`, and a `cluster` with the button and the date of the last review. Under a `divider`, a `grid` with a narrow side column holds the `in-page-navigation` beside the sections. Each section is a `section-heading` with an id, which the navigation links to, and any content under it: a list, a `process-list`, a `callout`, a `key-value-list`. Any page that explains one thing in sections is built the same way.',
  samples: [
    {
      name: 'With the list of sections at the side',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  <cf-breadcrumb>
    <cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item>
    <cf-breadcrumb-item href="#guides">Guides</cf-breadcrumb-item>
    <cf-breadcrumb-item>Who can use the storefront project</cf-breadcrumb-item>
  </cf-breadcrumb>
  <div class="cf-stack">
    <p class="cf-eyebrow-label">Cloud platform</p>
    <h1 class="cf-page-title">Who can use the storefront project</h1>
    <p class="cf-lead-paragraph">Employees and contractors can get access to a project through its access group. Access always goes to a group and never to an individual account.</p>
    <div class="cf-cluster">
      <cf-button icon-start="lock" href="#request">Request access</cf-button>
      <span class="cf-caption-text">Rules last reviewed October 20, 2026</span>
    </div>
  </div>
  <hr class="cf-divider">
  <div class="cf-grid cf-grid--side-start cf-grid--side-narrow cf-grid--loose">
    <cf-in-page-navigation data-inner="sections" sticky></cf-in-page-navigation>
    <div class="cf-stack cf-stack--loose">
      ${section('access-before', 'Before you ask', BEFORE)}
      ${section('access-how', 'How to request access', STEPS)}
      ${section('access-help', 'Get help', HELP)}
    </div>
  </div>
</div></div>`,
      inner: {
        sections: {
          items: [
            { id: 'access-before', label: 'Before you ask' },
            { id: 'access-how', label: 'How to request access' },
            { id: 'access-help', label: 'Get help' },
          ],
        },
      },
    },
    {
      name: 'A short page, with no list of sections',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  <div class="cf-stack">
    <h1 class="cf-page-title">Who can use the budget alerts</h1>
    <p class="cf-lead-paragraph">Project owner groups and budget analysts receive the alerts.</p>
    <span class="cf-caption-text">Rules last reviewed November 3, 2026</span>
  </div>
  <hr class="cf-divider">
  <section class="cf-stack"><h2 class="cf-section-heading">Before you ask</h2>${BEFORE}</section>
  <section class="cf-stack"><h2 class="cf-section-heading">Get help</h2>${HELP}</section>
</div></div>`,
    },
  ],
};
