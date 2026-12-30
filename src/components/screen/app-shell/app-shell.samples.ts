import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Header, navigation, and footer',
    tag: 'cf-app-shell',
    html: '<header slot="header" class="cf-band cf-band--brand cf-band--tight"><div class="cf-container cf-cluster cf-cluster--between"><div class="cf-stack cf-stack--tight"><a class="cf-link cf-link--standalone" href="#home"><strong class="cf-heading cf-heading--title-md">Records portal</strong></a><span class="cf-caption-text">Records team</span></div><cf-button variant="secondary" size="sm">Sign out</cf-button></div></header><cf-side-navigation slot="nav" label="Workspace" data-inner="nav"></cf-side-navigation><header class="cf-cluster cf-cluster--between cf-cluster--bottom"><div class="cf-stack cf-stack--tight"><p class="cf-eyebrow-label">Records portal</p><h1 class="cf-page-title">Overview</h1><p class="cf-lead-paragraph">You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026.</p></div><cf-button icon-start="plus">Request a project</cf-button></header><cf-card heading="This month at a glance" heading-level="2"><cf-key-value-list variant="bordered"><cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row><cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row><cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row></cf-key-value-list></cf-card><footer slot="footer" class="cf-band cf-band--subtle cf-band--line-above"><div class="cf-container cf-cluster cf-cluster--between"><p class="cf-caption-text">Copyright 2026 Records team.</p><nav class="cf-cluster" aria-label="Legal"><a class="cf-link" href="#privacy">Privacy</a><a class="cf-link" href="#terms">Terms</a><a class="cf-link" href="#contact-us">Contact us</a></nav></div></footer>',
    inner: {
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
    html: '<header slot="header" class="cf-band cf-band--brand cf-band--tight"><div class="cf-container cf-cluster cf-cluster--between"><div class="cf-stack cf-stack--tight"><a class="cf-link cf-link--standalone" href="#home"><strong class="cf-heading cf-heading--title-md">Records portal</strong></a><span class="cf-caption-text">Records team</span></div><cf-button variant="secondary" size="sm">Sign out</cf-button></div></header><cf-side-navigation slot="nav" label="Workspace" data-inner="nav"></cf-side-navigation><header class="cf-cluster cf-cluster--between cf-cluster--bottom"><div class="cf-stack cf-stack--tight"><p class="cf-eyebrow-label">Records portal</p><h1 class="cf-page-title">Overview</h1><p class="cf-lead-paragraph">You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026.</p></div><cf-button icon-start="plus">Request a project</cf-button></header><cf-card heading="This month at a glance" heading-level="2"><cf-key-value-list variant="bordered"><cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row><cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row><cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row></cf-key-value-list></cf-card><div slot="pane" class="cf-stack"><h2 class="cf-subheading">Need help?</h2><p class="cf-body-text">The platform team answers requests within 1 business day.</p><cf-link href="#ticket">Submit a ticket</cf-link></div><footer slot="footer" class="cf-band cf-band--subtle cf-band--line-above"><div class="cf-container cf-cluster cf-cluster--between"><p class="cf-caption-text">Copyright 2026 Records team.</p><nav class="cf-cluster" aria-label="Legal"><a class="cf-link" href="#privacy">Privacy</a><a class="cf-link" href="#terms">Terms</a><a class="cf-link" href="#contact-us">Contact us</a></nav></div></footer>',
    inner: {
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
    name: 'Internal tool, light and compact, no navigation, with a header that moves with the page',
    tag: 'cf-app-shell',
    settings: { density: 'compact', header: 'static' },
    html: '<header slot="header" class="cf-band cf-band--line-below cf-band--tight"><div class="cf-container cf-cluster cf-cluster--between"><div class="cf-stack cf-stack--tight"><a class="cf-link cf-link--standalone" href="#home"><strong class="cf-heading cf-heading--title-md">Records portal</strong></a><span class="cf-caption-text">Records team</span></div><cf-button variant="secondary" size="sm">Sign out</cf-button></div></header><header class="cf-cluster cf-cluster--between cf-cluster--bottom"><div class="cf-stack cf-stack--tight"><p class="cf-eyebrow-label">Records portal</p><h1 class="cf-page-title">Overview</h1><p class="cf-lead-paragraph">You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026.</p></div><cf-button icon-start="plus">Request a project</cf-button></header><cf-card heading="This month at a glance" heading-level="2"><cf-key-value-list variant="bordered"><cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row><cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row><cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row></cf-key-value-list></cf-card><footer slot="footer" class="cf-band cf-band--tight cf-band--line-above"><div class="cf-container cf-cluster cf-cluster--between"><p class="cf-caption-text">Copyright 2026 Records team.</p><nav class="cf-cluster" aria-label="Legal"><a class="cf-link" href="#privacy">Privacy</a><a class="cf-link" href="#terms">Terms</a><a class="cf-link" href="#contact-us">Contact us</a></nav></div></footer>',
  },
];
