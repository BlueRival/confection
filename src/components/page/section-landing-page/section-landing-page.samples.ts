import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const CARDS: SampleValue = [
  { heading: 'Security findings', href: '#security-findings', meta: '5 pages', description: 'See open findings, how severity is rated, and who owns each fix.' },
  { heading: 'Logging and monitoring', href: '#logging-and-monitoring', meta: '4 pages', description: 'See what is logged, where logs go, and how long they are kept.' },
  { heading: 'Compliance reporting', href: '#compliance-reporting', meta: '3 pages', description: 'Find the monthly compliance reports.' },
  { heading: 'Landing zone baseline', href: '#landing-zone-baseline', meta: '8 pages', description: 'Read the 24 controls every project must meet.' },
];
const card = (heading: string, description: string, meta: string): string => `<bx-section-landing-card heading="${heading}" href="#${heading.toLowerCase().replace(/ /g, '-')}" meta="${meta}" description="${description}"></bx-section-landing-card>`;
const breadcrumb = '<bx-breadcrumb slot="breadcrumb"><bx-breadcrumb-item href="#home">Home</bx-breadcrumb-item><bx-breadcrumb-item href="#guides">Guides</bx-breadcrumb-item><bx-breadcrumb-item>Security and compliance</bx-breadcrumb-item></bx-breadcrumb>';

export const samples: readonly Sample[] = [
  {
    name: 'Cards as a setting, with breadcrumb',
    tag: 'bx-section-landing-page',
    settings: { eyebrow: 'Guides', heading: 'Security and compliance', lead: 'Every project follows the same security rules. These pages explain the rules and what to do when a check fails.', cards: CARDS },
    html: breadcrumb + '<span slot="footer">Not sure where to start? Read the <a href="#guide">landing zone guide</a>.</span>',
  },
  {
    name: 'Cards in groups',
    tag: 'bx-section-landing-page',
    settings: { eyebrow: 'Guides', heading: 'Operate and build', label: 'Pages in this guide', lead: 'Pick a group to see its pages.' },
    html:
      '<bx-section-landing-group heading="Operate">' + card('Security findings', 'See open findings and who owns each fix.', '5 pages') + card('Logging and monitoring', 'See what is logged and how long logs are kept.', '4 pages') + '</bx-section-landing-group>' +
      '<bx-section-landing-group heading="Build">' + card('Access and identity', 'Learn how groups, roles, and service accounts work.', '6 pages') + card('Data protection', 'Read the rules for encryption and backups.', '7 pages') + '</bx-section-landing-group>',
  },
  {
    name: 'Three cards as content, level 2',
    tag: 'bx-section-landing-page',
    settings: { heading: 'Services', headingLevel: 2 },
    html: card('Project requests', 'Ask for a new project.', '1 page') + card('Budgets', 'Set budgets and alerts.', '3 pages') + card('Support', 'Ask a question or report a problem.', '2 pages'),
  },
];
