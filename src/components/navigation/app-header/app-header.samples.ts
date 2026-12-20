import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const ITEMS: SampleValue = [
  { href: '#home', label: 'Home', current: true },
  {
    label: 'Projects',
    children: [
      { href: '#active', label: 'Active projects' },
      { href: '#closed', label: 'Closed projects' },
    ],
  },
  { href: '#reports', label: 'Reports' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Header with its navigation',
    tag: 'cf-app-header',
    settings: { serviceName: 'Records portal', accountName: 'Records team', href: '#home' },
    html: '<cf-primary-navigation slot="navigation" variant="on-brand" data-inner="navigation"></cf-primary-navigation>',
    inner: { navigation: { items: ITEMS } },
  },
  {
    name: 'Light header',
    tag: 'cf-app-header',
    settings: { variant: 'light', serviceName: 'Storefront admin', accountName: 'Storefront', href: '#home' },
    html: '',
  },
  {
    name: 'Narrow header with the menu open and no brand band',
    html: '<div style="max-inline-size: 26rem"><cf-app-header service-name="Operations console" hide-brand-band menu-label="Sections" menu-open><cf-primary-navigation slot="navigation" variant="on-brand" data-inner="navigation"></cf-primary-navigation></cf-app-header></div>',
    inner: { navigation: { items: ITEMS } },
  },
];
