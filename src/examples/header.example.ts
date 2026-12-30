import type { Example, SampleValue } from '../../spec-support/sample.ts';

const items: SampleValue[] = [
  { href: '#overview', label: 'Overview', current: true },
  { href: '#shipments', label: 'Shipments' },
  { href: '#planning', label: 'Planning' },
  { href: '#finance', label: 'Finance' },
  { href: '#help', label: 'Help' },
];

const BRAND_LINE = '<hr class="cf-divider cf-divider--brand" aria-hidden="true" />';
const identity = (name: string, team: string): string => `<div class="cf-stack cf-stack--tight">
          <a class="cf-link cf-link--standalone" href="#home"><strong class="cf-heading cf-heading--title-md">${name}</strong></a>
          <span class="cf-caption-text">${team}</span>
        </div>`;
const navigation = (name: string, variant = ''): string =>
  `<cf-primary-navigation${variant} collapsible label="Main" data-inner="${name}"></cf-primary-navigation>`;

export const example: Example = {
  title: 'Header',
  group: 'Navigation',
  description:
    'The top of an application or a site. It is no component, because every product arranges its header in its own way: a band holds the background, a container lines it up with the page, a cluster puts the name at one end and the actions at the other, and the primary navigation folds behind a menu button where there is little room. In an application shell it goes in the header region, which keeps it at the top of the window.',
  samples: [
    {
      name: 'On the brand color, with a search, actions and navigation',
      html: `<header>
  ${BRAND_LINE}
  <div class="cf-band cf-band--brand cf-band--tight">
    <div class="cf-container cf-stack cf-stack--tight">
      <div class="cf-cluster cf-cluster--between">
        ${identity('Parcel desk', 'Operations')}
        <div class="cf-cluster">
          <cf-search-input label="Search shipments" hide-label size="sm" placeholder="Search shipments"></cf-search-input>
          <cf-button variant="secondary" size="sm" icon-start="help">Help</cf-button>
        </div>
      </div>
      ${navigation('brand', ' variant="on-brand"')}
    </div>
  </div>
</header>`,
      inner: { brand: { items } },
    },
    {
      name: 'Light, with a line in the brand color below',
      html: `<header class="cf-band cf-band--tight cf-band--line-below">
  <div class="cf-container cf-stack cf-stack--tight">
    <div class="cf-cluster cf-cluster--between">
      ${identity('Parcel desk', 'Operations')}
      <cf-button variant="secondary" size="sm">Sign out</cf-button>
    </div>
    ${navigation('light')}
  </div>
</header>`,
      inner: { light: { items } },
    },
    {
      name: 'Only the name, for a tool with one screen',
      html: `<header class="cf-band cf-band--brand cf-band--tight">
  <div class="cf-container cf-cluster cf-cluster--between">
    ${identity('Parcel desk', 'Operations')}
    <a class="cf-link" href="#help">Help</a>
  </div>
</header>`,
    },
  ],
};
