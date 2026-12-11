import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Default header', tag: 'bx-app-header', settings: { serviceName: 'Records portal', accountName: 'Records team', href: '#home' }, html: '' },
  { name: 'Light header', tag: 'bx-app-header', settings: { variant: 'light', serviceName: 'Storefront admin', accountName: 'Storefront', href: '#home' }, html: '' },
  { name: 'Header with the menu open and no brand band', tag: 'bx-app-header', settings: { serviceName: 'Operations console', hideBrandBand: true, menuLabel: 'Sections', menuOpen: true }, html: '' },
];
