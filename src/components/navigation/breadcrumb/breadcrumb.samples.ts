import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Trail as a setting',
    tag: 'cf-breadcrumb',
    settings: {
      trail: [
        { text: 'Home', href: '#home' },
        { text: 'Projects', href: '#projects' },
        { text: 'Storefront', href: '#storefront' },
        { text: 'Budget' },
      ],
    },
    html: '',
  },
  {
    name: 'Trail as items, with a label',
    tag: 'cf-breadcrumb',
    settings: { label: 'You are here' },
    html: '<cf-breadcrumb-item href="#home">Home</cf-breadcrumb-item><cf-breadcrumb-item href="#reports">Reports</cf-breadcrumb-item><cf-breadcrumb-item>Quarterly summary</cf-breadcrumb-item>',
  },
  { name: 'Short trail', tag: 'cf-breadcrumb', settings: { trail: [{ text: 'Dashboard', href: '#dashboard' }, { text: 'Settings' }] }, html: '' },
];
