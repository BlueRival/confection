import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Header, navigation, and footer',
    tag: 'cf-app-shell',
    html: '<cf-app-header slot="header" service-name="Records portal" account-name="Records team" href="#home"></cf-app-header><cf-side-navigation slot="nav" label="Workspace" data-inner="nav"></cf-side-navigation><cf-page-header eyebrow="Records portal" heading="Overview" lead="You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026."><cf-button slot="actions" icon-start="plus">Request a project</cf-button></cf-page-header><cf-card heading="This month at a glance" heading-level="2"><cf-key-value-list variant="bordered"><cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row><cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row><cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row></cf-key-value-list></cf-card><cf-app-footer slot="footer" account-name="Records team" copyright="Copyright 2026 Records team." data-inner="ftr"></cf-app-footer>',
    inner: {
      ftr: {
        sections: [
          {
            heading: 'Services',
            links: [
              { label: 'Permits', href: '#permits' },
              { label: 'Payments', href: '#payments' },
            ],
          },
          {
            heading: 'Resources',
            links: [
              { label: 'Guides', href: '#guides' },
              { label: 'Contact us', href: '#contact-us' },
            ],
          },
        ],
      },
      nav: {
        items: [
          { label: 'Overview', href: '#overview', icon: 'home', current: true },
          { label: 'Projects', href: '#projects', icon: 'folder' },
          { label: 'Reports', href: '#reports', icon: 'chart' },
          { label: 'Settings', href: '#settings', icon: 'settings' },
        ],
      },
    },
  },
  {
    name: 'With a supporting pane',
    tag: 'cf-app-shell',
    html: '<cf-app-header slot="header" service-name="Records portal" account-name="Records team" href="#home"></cf-app-header><cf-side-navigation slot="nav" label="Workspace" data-inner="nav"></cf-side-navigation><cf-page-header eyebrow="Records portal" heading="Overview" lead="You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026."><cf-button slot="actions" icon-start="plus">Request a project</cf-button></cf-page-header><cf-card heading="This month at a glance" heading-level="2"><cf-key-value-list variant="bordered"><cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row><cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row><cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row></cf-key-value-list></cf-card><div slot="pane" class="cf-stack"><h2 class="cf-subheading">Need help?</h2><p class="cf-body-text">The platform team answers requests within 1 business day.</p><cf-link href="#ticket">Submit a ticket</cf-link></div><cf-app-footer slot="footer" account-name="Records team" copyright="Copyright 2026 Records team." data-inner="ftr"></cf-app-footer>',
    inner: {
      ftr: {
        sections: [
          {
            heading: 'Services',
            links: [
              { label: 'Permits', href: '#permits' },
              { label: 'Payments', href: '#payments' },
            ],
          },
          {
            heading: 'Resources',
            links: [
              { label: 'Guides', href: '#guides' },
              { label: 'Contact us', href: '#contact-us' },
            ],
          },
        ],
      },
      nav: {
        items: [
          { label: 'Overview', href: '#overview', icon: 'home', current: true },
          { label: 'Projects', href: '#projects', icon: 'folder' },
          { label: 'Reports', href: '#reports', icon: 'chart' },
          { label: 'Settings', href: '#settings', icon: 'settings' },
        ],
      },
    },
  },
  {
    name: 'Internal tool, light and compact, no navigation',
    tag: 'cf-app-shell',
    settings: { density: 'compact' },
    html: '<cf-app-header slot="header" service-name="Records portal" account-name="Records team" href="#home" variant="light"></cf-app-header><cf-page-header eyebrow="Records portal" heading="Overview" lead="You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026."><cf-button slot="actions" icon-start="plus">Request a project</cf-button></cf-page-header><cf-card heading="This month at a glance" heading-level="2"><cf-key-value-list variant="bordered"><cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row><cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row><cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row></cf-key-value-list></cf-card><cf-app-footer slot="footer" account-name="Records team" copyright="Copyright 2026 Records team." data-inner="ftr" variant="light"></cf-app-footer>',
    inner: {
      ftr: {
        sections: [
          {
            heading: 'Services',
            links: [
              { label: 'Permits', href: '#permits' },
              { label: 'Payments', href: '#payments' },
            ],
          },
          {
            heading: 'Resources',
            links: [
              { label: 'Guides', href: '#guides' },
              { label: 'Contact us', href: '#contact-us' },
            ],
          },
        ],
      },
    },
  },
];
