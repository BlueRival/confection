import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ITEMS: SampleValue = [
  { href: '#home', label: 'Home', current: true },
  { href: '#projects', label: 'Projects' },
  { href: '#reports', label: 'Reports' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Header with its navigation',
    tag: 'bx-app-header',
    settings: { serviceName: 'Records portal', accountName: 'Records team', href: '#home' },
    html: '<bx-primary-navigation slot="navigation" data-inner="navigation"></bx-primary-navigation>',
    inner: { navigation: { items: ITEMS } },
  },
  { name: 'Light header', tag: 'bx-app-header', settings: { variant: 'light', serviceName: 'Storefront admin', accountName: 'Storefront', href: '#home' }, html: '' },
  { name: 'Header with the menu open and no brand band', tag: 'bx-app-header', settings: { serviceName: 'Operations console', hideBrandBand: true, menuLabel: 'Sections', menuOpen: true }, html: '' },
];
