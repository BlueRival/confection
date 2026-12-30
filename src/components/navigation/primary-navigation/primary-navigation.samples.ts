import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { href: '#home', label: 'Home', icon: 'home', current: true },
  { href: '#projects', label: 'Projects', icon: 'folder' },
  { href: '#reports', label: 'Reports', icon: 'chart' },
  { href: '#team', label: 'Team', icon: 'users' },
  { href: '#help', label: 'Help', icon: 'help' },
];

const groups: SampleValue[] = [
  { href: '#home', label: 'Home' },
  {
    label: 'Records',
    children: [
      { href: '#search', label: 'Search records' },
      { href: '#requests', label: 'Requests', current: true },
      { href: '#archive', label: 'Archive' },
    ],
  },
  { href: '#reports', label: 'Reports' },
  {
    label: 'Help',
    children: [
      { href: '#guides', label: 'Guides' },
      { href: '#contact', label: 'Contact the support team' },
    ],
  },
  { label: 'Forecast', disabled: true },
  { label: 'Sign out', value: 'sign-out' },
];

const many: SampleValue[] = [
  { href: '#home', label: 'Home' },
  { href: '#records', label: 'Records and requests', current: true },
  { href: '#reports', label: 'Reports and statistics' },
  { href: '#funding', label: 'Grants and funding' },
  {
    label: 'Community programs',
    children: [
      { href: '#events', label: 'Events' },
      { href: '#volunteers', label: 'Volunteers' },
    ],
  },
  { href: '#help', label: 'Help and support' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Navigation that waits behind a menu button where there is little room',
    tag: 'cf-primary-navigation',
    settings: { items, collapsible: true },
    html: '',
  },
  {
    name: 'Navigation on a brand color, with a More button for the entries that do not fit',
    html: '<div style="max-inline-size: 54rem; background: var(--cf-color-background-brand)"><cf-primary-navigation variant="on-brand" overflow="more" label="Main" data-inner="navigation"></cf-primary-navigation></div>',
    inner: { navigation: { items: many } },
  },
  { name: 'Groups that open a panel', tag: 'cf-primary-navigation', settings: { items: groups, label: 'Sections' }, html: '' },
];
