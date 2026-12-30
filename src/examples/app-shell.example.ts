import type { Example, SampleValue } from '../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'Overview', href: '#overview', icon: 'home', current: true },
  { label: 'Projects', href: '#projects', icon: 'folder' },
  { label: 'Reports', href: '#reports', icon: 'chart' },
  { label: 'Settings', href: '#settings', icon: 'settings' },
];
const SKIP = '<cf-link variant="skip"></cf-link>';
const header = (kind: string): string => `<header class="cf-band cf-band--tight ${kind}">
  <div class="cf-container cf-cluster cf-cluster--between">
    <a class="cf-link cf-link--standalone" href="#home"><strong class="cf-heading cf-heading--title-md">Records portal</strong></a>
    <cf-button variant="secondary" size="sm">Sign out</cf-button>
  </div>
</header>`;
const FOOTER = `<footer class="cf-band cf-band--subtle cf-band--tight cf-band--line-above">
  <div class="cf-container cf-cluster cf-cluster--between">
    <p class="cf-caption-text">Copyright 2026 Records team.</p>
    <nav class="cf-cluster" aria-label="Legal"><a class="cf-link" href="#privacy">Privacy</a><a class="cf-link" href="#terms">Terms</a></nav>
  </div>
</footer>`;
const MENU = '<cf-side-navigation sticky label="Workspace" data-inner="menu"></cf-side-navigation>';
const main = (columns = ''): string => `<main class="cf-stack">
      <div class="cf-cluster cf-cluster--between">
        <div class="cf-stack cf-stack--tight"><p class="cf-eyebrow-label">Records portal</p><h1 class="cf-page-title">Overview</h1></div>
        <cf-button icon-start="plus">Request a project</cf-button>
      </div>
      <p class="cf-lead-paragraph">You manage 4 projects for 3 teams. 1 project needs a budget review before November 15, 2026.</p>
      <cf-card heading="This month" heading-level="2">
        <cf-key-value-list variant="bordered">
          <cf-key-value-list-row label="Projects">4 across 3 teams</cf-key-value-list-row>
          <cf-key-value-list-row label="Spend this month">$149,360 of $185,000 budgeted</cf-key-value-list-row>
          <cf-key-value-list-row label="Open findings">24, and 3 need action this week</cf-key-value-list-row>
        </cf-key-value-list>
      </cf-card>
    </main>${columns}`;
const HELP = `
      <aside aria-label="Help">
        <cf-card heading="Need help?" heading-level="2"><p class="cf-body-text">The platform team answers requests within 1 business day.</p><cf-link href="#ticket">Submit a ticket</cf-link></cf-card>
      </aside>`;
const body = (content: string): string => `<div class="cf-band cf-band--canvas">
  <div class="cf-container">
    ${content}
  </div>
</div>`;
const withMenu = (content: string): string => `<div class="cf-grid cf-grid--side-start cf-grid--side-fit cf-grid--loose">
    ${MENU}
    ${content}
    </div>`;

export const example: Example = {
  title: 'App shell',
  group: 'Pages',
  description:
    'The frame around every screen of an application: a header, a menu at the side, the content and a footer. A `link` of the kind skip comes first and takes a keyboard user past the header and the menu. The header is a `band` that stays at the top of the window. The menu is a `side-navigation` with `sticky`, so it stays in view below the header, and on a narrow screen it folds behind a button. A `grid` with a side column as wide as the menu puts the content beside it, and the `container` in each band puts the header, the content and the footer on one line. For denser rows in the tools of a staff, set `data-density="compact"` on the page.',
  samples: [
    {
      name: 'A header, a menu and a footer',
      html: `${SKIP}\n${header('cf-band--brand cf-band--sticky')}\n${body(withMenu(main()))}\n${FOOTER}`,
      inner: { menu: { items } },
    },
    {
      name: 'With a panel of help beside the content',
      html: `${SKIP}\n${header('cf-band--brand cf-band--sticky')}\n${body(withMenu(`<div class="cf-grid cf-grid--side-end">\n    ${main(HELP)}\n    </div>`))}\n${FOOTER}`,
      inner: { menu: { items } },
    },
    {
      name: 'A light header that moves with the page, without a menu',
      html: `${SKIP}\n${header('cf-band--line-below')}\n${body(main())}\n${FOOTER}`,
    },
  ],
};
