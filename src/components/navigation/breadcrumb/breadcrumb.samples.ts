import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Trail as a setting',
    tag: 'bx-breadcrumb',
    settings: { trail: [{ text: 'Home', href: '#home' }, { text: 'Projects', href: '#projects' }, { text: 'Storefront', href: '#storefront' }, { text: 'Budget' }] },
    html: '',
  },
  {
    name: 'Trail as items, with a label',
    tag: 'bx-breadcrumb',
    settings: { label: 'You are here' },
    html: '<bx-breadcrumb-item href="#home">Home</bx-breadcrumb-item><bx-breadcrumb-item href="#reports">Reports</bx-breadcrumb-item><bx-breadcrumb-item>Quarterly summary</bx-breadcrumb-item>',
  },
  { name: 'Short trail', tag: 'bx-breadcrumb', settings: { trail: [{ text: 'Dashboard', href: '#dashboard' }, { text: 'Settings' }] }, html: '' },
];
