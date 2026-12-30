import type { Example } from '../../spec-support/sample.ts';

const page = (heading: string, pages: string, text: string, level = 2): string =>
  `<cf-card heading="${heading}" heading-level="${level}" href="#page" meta="${pages}"><p>${text}</p></cf-card>`;
const FINDINGS = (level?: number): string =>
  page('Security findings', '5 pages', 'See open findings, how severity is rated, and who owns each fix.', level);
const LOGGING = (level?: number): string =>
  page('Logging and monitoring', '4 pages', 'See what is logged, where logs go, and how long they are kept.', level);
const REPORTING = (level?: number): string => page('Compliance reporting', '3 pages', 'Find the monthly compliance reports.', level);
const BASELINE = (level?: number): string => page('Landing zone baseline', '8 pages', 'Read the 24 controls every project must meet.', level);
const header = (crumb: string, eyebrow: string, heading: string, lead: string): string => `<cf-breadcrumb>
    <cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item><cf-breadcrumb-item href="#guides">Guides</cf-breadcrumb-item><cf-breadcrumb-item>${crumb}</cf-breadcrumb-item>
  </cf-breadcrumb>
  <header class="cf-stack cf-stack--tight">
    <p class="cf-eyebrow-label">${eyebrow}</p>
    <h1 class="cf-page-title">${heading}</h1>
    <p class="cf-lead-paragraph">${lead}</p>
  </header>`;
const group = (heading: string, cards: string): string => `<section class="cf-stack">
    <h2 class="cf-section-heading">${heading}</h2>
    <div class="cf-grid cf-grid--cols-3">${cards}</div>
  </section>`;

export const example: Example = {
  title: 'Section landing page',
  group: 'Pages',
  description:
    'The first page of one section of a service: it says what the section is for and links to each of its pages. Under the `breadcrumb` stand the `eyebrow-label`, the name of the section as the `h1` and a `lead-paragraph`. The pages are a `grid` of `card`s that are each one link, with the number of pages behind it as the `meta`. A section of seven pages or more puts the cards in groups, each under a `section-heading`. One sentence under a `divider` points to help. Name a card after its page, and say in one sentence what the reader finds there.',
  samples: [
    {
      name: 'Four pages',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  ${header('Security and compliance', 'Guides', 'Security and compliance', 'Every project follows the same security rules. These pages explain the rules and what to do when a check fails.')}
  <div class="cf-grid cf-grid--cols-3">${FINDINGS()}${LOGGING()}${REPORTING()}${BASELINE()}</div>
  <hr class="cf-divider">
  <p class="cf-body-text">Not sure where to start? Read the <a class="cf-link" href="#guide">landing zone guide</a>.</p>
</div></div>`,
    },
    {
      name: 'Pages in groups',
      html: `<div class="cf-container cf-container--flush"><div class="cf-stack cf-stack--loose">
  ${header('Operate and build', 'Guides', 'Operate and build', 'Pick a group to see its pages.')}
  ${group('Operate', FINDINGS(3) + LOGGING(3) + REPORTING(3))}
  ${group('Build', BASELINE(3) + page('Networks', '6 pages', 'Connect a project to the shared networks.', 3))}
</div></div>`,
    },
  ],
};
