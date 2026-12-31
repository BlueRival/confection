import type { Example } from '../../spec-support/sample.ts';

const task = (heading: string, text: string, href: string): string =>
  `<cf-card heading="${heading}" heading-level="3" href="${href}"><p>${text}</p></cf-card>`;
const news = (date: string, heading: string, text: string): string => `<li class="cf-stack cf-stack--tight">
        <p class="cf-caption-text">${date}</p>
        <h3 class="cf-heading cf-heading--title-sm"><a class="cf-link" href="#news">${heading}</a></h3>
        <p class="cf-body-text">${text}</p>
      </li>`;
const HERO = `<div class="cf-stack">
      <p class="cf-eyebrow-label">Platform team</p>
      <h1 class="cf-heading cf-heading--display-sm">Cloud platform</h1>
      <p class="cf-lead-paragraph">Request, secure, and manage cloud projects for your team. The platform support team sets up each project to standard.</p>
      <div class="cf-cluster"><cf-button size="lg" icon-start="plus">Request a project</cf-button><a class="cf-link" href="#signin">Sign in to see your projects</a></div>
    </div>`;
const STATUS = `<cf-card heading="Service status" heading-level="2">
      <div class="cf-stack">
        <cf-tag mark="tone" tone="success" label="All services operating"></cf-tag>
        <div class="cf-grid cf-grid--cols-2 cf-grid--tight">
          <cf-stat-block label="Projects" value="1,284"></cf-stat-block>
          <cf-stat-block label="Teams" value="19"></cf-stat-block>
          <cf-stat-block label="Approved in October" value="63"></cf-stat-block>
        </div>
      </div>
      <a slot="footer" class="cf-link" href="#status">View the status history</a>
    </cf-card>`;
const band = (content: string): string =>
  `<section style="background: var(--cf-color-background-brand-subtle); padding-block: var(--cf-space-800)"><div class="cf-container">${content}</div></section>`;
const TASKS = `<section class="cf-stack">
    <h2 class="cf-section-heading">What do you want to do?</h2>
    <div class="cf-grid cf-grid--cols-3">
      ${task('Request a project', 'Get a cloud project for a new workload. Most requests are approved within 2 business days.', '#request')}
      ${task('Check a budget', 'See what each project has spent this month and change the alert threshold.', '#budgets')}
      ${task('Review security findings', 'See open findings for your projects and who owns the fix.', '#findings')}
      ${task('Request access', 'Ask a project owner for a role on a project you work on.', '#access')}
      ${task('Read the landing zone guide', 'Learn how projects are named, networked, and secured.', '#guide')}
      ${task('Get support', 'Ask the platform support team a question or report a problem.', '#support')}
    </div>
  </section>`;
const UPDATES = `<section class="cf-stack">
      <div class="cf-cluster cf-cluster--between"><h2 class="cf-section-heading">Updates</h2><a class="cf-link" href="#updates">All updates</a></div>
      <ul class="cf-unordered-list cf-unordered-list--plain cf-stack">
      ${news('October 28, 2026', 'Budget alerts now go to project owner groups', 'Alerts for every production project go to the owner group instead of one person.')}
      ${news('October 14, 2026', 'The storefront platform moved to production', 'The first workload built entirely on the new landing zone is live.')}
      ${news('September 30, 2026', 'New naming standard for projects takes effect', 'Project names use the team code, the workload, and the environment.')}
      </ul>
    </section>`;
const HELP = `<cf-card variant="subtle" heading="Get help" heading-level="2">
      <div class="cf-stack">
        <cf-key-value-list>
          <cf-key-value-list-row label="Email">support@example.test</cf-key-value-list-row>
          <cf-key-value-list-row label="Office hours">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row>
          <cf-key-value-list-row label="Response time">Within 1 business day</cf-key-value-list-row>
        </cf-key-value-list>
        <div class="cf-cluster"><cf-button variant="secondary" icon-start="mail">Submit a ticket</cf-button></div>
      </div>
    </cf-card>`;

export const example: Example = {
  title: 'Service start page',
  group: 'Pages',
  description:
    'The first page of an internal service: it names the service, offers the main task, and links to the tasks, the news and the help that people come for. The top is a band in the subtle brand color with a `container` inside: the `eyebrow-label`, the name of the service as the `h1`, a `lead-paragraph`, and a `cluster` with one large `button` and a `link`. A `card` beside it shows the state of the service with a `tag` and `stat-block`s. The tasks are a `grid` of cards that are each one link. The news is a plain list with the date as `caption-text`, and the help is a subtle `card` with a `key-value-list`. An urgent notice is an `alert-banner` above the band. Offer one main task, and at most six cards.',
  samples: [
    {
      name: 'Tasks, updates, figures and help',
      html: `<div class="cf-stack cf-stack--loose">
  ${band(`<div class="cf-grid cf-grid--side-end">
    ${HERO}
    ${STATUS}
  </div>`)}
  <div class="cf-container"><div class="cf-stack cf-stack--loose">
  ${TASKS}
  <div class="cf-grid cf-grid--side-end">
    ${UPDATES}
    ${HELP}
  </div>
  </div></div>
</div>`,
    },
    {
      name: 'A notice above the name, and the tasks',
      html: `<div class="cf-stack cf-stack--loose">
  <div>
  <cf-alert-banner variant="warning" heading="Planned maintenance on November 7" edge-to-edge>New projects cannot be requested from 6 a.m. to 8 a.m. UTC.</cf-alert-banner>
  ${band(HERO)}
  </div>
  <div class="cf-container">${TASKS}</div>
</div>`,
    },
  ],
};
