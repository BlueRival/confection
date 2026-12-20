import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const TASKS: SampleValue = [
  {
    icon: 'cloud',
    heading: 'Request a project',
    text: 'Get a cloud project for a new workload. Most requests are approved within 2 business days.',
    href: '#request',
  },
  { icon: 'chart', heading: 'Check a budget', text: 'See what each project has spent this month and change the alert threshold.', href: '#budgets' },
  { icon: 'shield', heading: 'Review security findings', text: 'See open findings for your projects and who owns the fix.', href: '#findings' },
  { icon: 'lock', heading: 'Request access', text: 'Ask a project owner for a role on a project you work on.', href: '#access' },
  { icon: 'document', heading: 'Read the landing zone guide', text: 'Learn how projects are named, networked, and secured.', href: '#guide' },
  { icon: 'help', heading: 'Get support', text: 'Ask the platform support team a question or report a problem.', href: '#support' },
];
const NEWS: SampleValue = [
  {
    date: 'October 28, 2026',
    heading: 'Budget alerts now go to project owner groups',
    text: 'Alerts for every production project go to the owner group instead of one person.',
    href: '#news-1',
  },
  {
    date: 'October 14, 2026',
    heading: 'The storefront platform moved to production',
    text: 'The first workload built entirely on the new landing zone is live.',
    href: '#news-2',
  },
  {
    date: 'September 30, 2026',
    heading: 'New naming standard for projects takes effect',
    text: 'Project names use the team code, the workload, and the environment.',
    href: '#news-3',
  },
];
const figure = (label: string, value: string): string => `<cf-stat-block slot="figures" label="${label}" value="${value}"></cf-stat-block>`;
const help =
  '<cf-key-value-list slot="help"><cf-key-value-list-row label="Email">support@example.test</cf-key-value-list-row><cf-key-value-list-row label="Office hours">Tuesdays and Thursdays, 1 p.m. to 3 p.m. UTC</cf-key-value-list-row><cf-key-value-list-row label="Response time">Within 1 business day</cf-key-value-list-row></cf-key-value-list><div slot="help" class="cf-cluster"><cf-button variant="secondary" icon-start="mail">Submit a ticket</cf-button></div>';

export const samples: readonly Sample[] = [
  {
    name: 'Tasks, updates, figures, and help',
    tag: 'cf-home-page',
    settings: {
      eyebrow: 'Platform team',
      heading: 'Cloud platform',
      lead: 'Request, secure, and manage cloud projects for your team. The platform support team sets up each project to standard.',
      asideHeading: 'Service status',
      asideLinkLabel: 'View the status history',
      asideLinkHref: '#status',
      tasks: TASKS,
      news: NEWS,
    },
    html: [
      '<cf-button size="lg" icon-start="plus">Request a project</cf-button>',
      '<cf-link href="#signin">Sign in to see your projects</cf-link>',
      '<span slot="hero-aside" class="cf-status-pill cf-status-pill--success">All services operating</span>',
      figure('Projects', '1,284'),
      figure('Teams', '19'),
      figure('Approved in October', '63'),
      help,
    ].join(''),
  },
  {
    name: 'With an alert, no updates',
    tag: 'cf-home-page',
    settings: {
      heading: 'Cloud platform',
      lead: 'Request and manage cloud projects.',
      tasks: (TASKS as unknown[]).slice(0, 3) as SampleValue,
      tasksHeading: 'Start here',
      headingLevel: 2,
    },
    html: '<cf-alert-banner slot="alerts" variant="warning" heading="Planned maintenance on Saturday, November 7, 2026">The request form is unavailable from 10 p.m. to 2 a.m. UTC. Running projects are not affected.</cf-alert-banner><cf-button icon-start="plus">Request a project</cf-button>',
  },
  {
    name: 'Custom headings, two updates',
    tag: 'cf-home-page',
    settings: {
      eyebrow: 'Records team',
      heading: 'Records portal',
      lead: 'Find, request, and review records.',
      tasksHeading: 'Common requests',
      tasks: (TASKS as unknown[]).slice(3) as SampleValue,
      newsHeading: 'Latest news',
      newsLinkLabel: 'All news',
      newsLinkHref: '#all-news',
      news: (NEWS as unknown[]).slice(0, 2) as SampleValue,
      helpHeading: 'Contact us',
    },
    html: '<cf-button icon-start="search">Search records</cf-button>' + help,
  },
];
