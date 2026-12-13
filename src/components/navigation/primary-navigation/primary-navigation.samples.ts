import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { href: '#home', label: 'Home', current: true },
  { href: '#projects', label: 'Projects' },
  { href: '#reports', label: 'Reports' },
  { href: '#team', label: 'Team' },
  { href: '#help', label: 'Help' },
];

const groups: SampleValue[] = [
  { href: '#home', label: 'Home' },
  { label: 'Records', children: [{ href: '#search', label: 'Search records' }, { href: '#requests', label: 'Requests', current: true }, { href: '#archive', label: 'Archive' }] },
  { href: '#reports', label: 'Reports' },
  { label: 'Help', children: [{ href: '#guides', label: 'Guides' }, { href: '#contact', label: 'Contact the support team' }] },
];

export const samples: readonly Sample[] = [
  { name: 'Default navigation', tag: 'bx-primary-navigation', settings: { items }, html: '' },
  { name: 'Navigation on a brand color', html: '<div style="background: var(--bx-color-background-brand)"><bx-primary-navigation data-inner="navigation"></bx-primary-navigation></div>', inner: { navigation: { items: [{ href: '#home', label: 'Home' }, { href: '#projects', label: 'Projects' }, { href: '#reports', label: 'Reports', current: true }, { href: '#team', label: 'Team' }], variant: 'on-brand', label: 'Main' } } },
  { name: 'Groups that open a panel', tag: 'bx-primary-navigation', settings: { items: groups, label: 'Sections' }, html: '' },
];
