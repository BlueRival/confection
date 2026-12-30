import type { Example } from '../../spec-support/sample.ts';

const link = (label: string): string => `<cf-link-list-item href="#${label.toLowerCase().replaceAll(' ', '-')}">${label}</cf-link-list-item>`;
const column = (heading: string, labels: readonly string[]): string =>
  `<cf-link-list heading="${heading}" heading-level="2" compact>${labels.map(link).join('')}</cf-link-list>`;
const COLUMNS = `<div class="cf-grid cf-grid--cols-3">
      ${column('Services', ['Send a parcel', 'Track a parcel', 'Prices'])}
      ${column('Company', ['About us', 'Careers', 'Press'])}
      ${column('Help', ['Contact us', 'Delivery times', 'Report a problem'])}
    </div>`;
const LEGAL = `<div class="cf-cluster cf-cluster--between">
      <p class="cf-caption-text">Copyright 2026 Parcel desk.</p>
      <nav class="cf-cluster" aria-label="Legal">
        <a class="cf-link" href="#privacy">Privacy</a><a class="cf-link" href="#terms">Terms</a><a class="cf-link" href="#accessibility">Accessibility</a>
      </nav>
    </div>`;

export const example: Example = {
  title: 'Footer',
  group: 'Navigation',
  description:
    'The bottom of an application or a site. It is no component, because every product has its own footer: a band holds the background, a container lines it up with the page, a grid of link lists holds the columns, and a cluster holds the legal line with its links. In an application shell it goes in the footer region.',
  samples: [
    {
      name: 'Columns of links, and a legal line',
      html: `<footer class="cf-band cf-band--subtle cf-band--line-above">
  <div class="cf-container cf-stack cf-stack--loose">
    ${COLUMNS}
    <hr class="cf-divider" />
    ${LEGAL}
  </div>
</footer>`,
    },
    {
      name: 'One line, for an application',
      html: `<footer class="cf-band cf-band--tight cf-band--line-above">
  <div class="cf-container">
    ${LEGAL}
  </div>
</footer>`,
    },
    {
      name: 'On the brand color',
      html: `<footer class="cf-band cf-band--brand">
  <div class="cf-container cf-cluster cf-cluster--between">
    <div class="cf-stack cf-stack--tight">
      <strong class="cf-heading cf-heading--title-md">Parcel desk</strong>
      <span class="cf-caption-text">Every parcel, one screen.</span>
    </div>
    <nav class="cf-cluster" aria-label="Legal">
      <a class="cf-link" href="#privacy">Privacy</a><a class="cf-link" href="#terms">Terms</a><a class="cf-link" href="#contact">Contact us</a>
    </nav>
  </div>
</footer>`,
    },
  ],
};
