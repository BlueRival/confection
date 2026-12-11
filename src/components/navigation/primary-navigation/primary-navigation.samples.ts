import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { href: '#home', label: 'Home', current: true },
  { href: '#projects', label: 'Projects' },
  { href: '#reports', label: 'Reports' },
  { href: '#team', label: 'Team' },
  { href: '#help', label: 'Help' },
];

export const samples: readonly Sample[] = [
  { name: 'Default navigation', tag: 'bx-primary-navigation', settings: { items }, html: '' },
  { name: 'Navigation on a brand color', tag: 'bx-primary-navigation', settings: { items: [{ href: '#home', label: 'Home' }, { href: '#projects', label: 'Projects' }, { href: '#reports', label: 'Reports', current: true }, { href: '#team', label: 'Team' }], variant: 'on-brand', label: 'Main' }, html: '' },
  { name: 'Short navigation', tag: 'bx-primary-navigation', settings: { items: items.slice(0, 3), label: 'Sections' }, html: '' },
];
