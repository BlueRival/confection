import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'Overview', href: '#overview', icon: 'home' },
  {
    label: 'Projects',
    icon: 'folder',
    children: [
      { label: 'Active', href: '#active', current: true },
      { label: 'Archived', href: '#archived' },
    ],
  },
  { label: 'Reports', href: '#reports', icon: 'chart' },
  { label: 'Team', href: '#team', icon: 'users' },
  { label: 'Settings', href: '#settings', icon: 'settings' },
];

const more: SampleValue[] = [
  { label: 'Orders', href: '#orders', icon: 'cart', current: true, heading: 'Shop' },
  { label: 'Returns', href: '#returns', icon: 'refresh' },
  { label: 'Forecast', icon: 'chart', disabled: true },
  { label: 'Invite a person', value: 'invite', icon: 'person', heading: 'Team', divider: true },
  {
    label: 'Export',
    icon: 'download',
    children: [
      { label: 'Orders', value: 'export-orders' },
      { label: 'Customers', value: 'export-customers' },
    ],
  },
  { label: 'Close the shop', value: 'close', icon: 'trash', warning: true, divider: true },
];

export const samples: readonly Sample[] = [
  { name: 'Side navigation with a group', tag: 'cf-side-navigation', settings: { items, label: 'Workspace' }, html: '' },
  { name: 'Links and actions under headings', tag: 'cf-side-navigation', settings: { items: more, open: true, label: 'Shop' }, html: '' },
  { name: 'Collapsed to icons', tag: 'cf-side-navigation', settings: { items, collapsed: true, label: 'Workspace' }, html: '' },
];
