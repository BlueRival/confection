import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'Overview', href: '#overview', icon: 'home', current: true },
  {
    label: 'Projects',
    icon: 'folder',
    children: [
      { label: 'Active', href: '#active' },
      { label: 'Archived', href: '#archived' },
    ],
  },
  { label: 'Reports', href: '#reports', icon: 'chart' },
  { label: 'Team', href: '#team', icon: 'users' },
  { label: 'Settings', href: '#settings', icon: 'settings' },
];

export const samples: readonly Sample[] = [
  { name: 'Side navigation with a group', tag: 'cf-side-navigation', settings: { items, label: 'Workspace' }, html: '' },
  { name: 'Collapsed to icons', tag: 'cf-side-navigation', settings: { items, collapsed: true, label: 'Workspace' }, html: '' },
  {
    name: 'Open with a current item inside the group',
    tag: 'cf-side-navigation',
    settings: {
      open: true,
      toggleLabel: 'In this guide',
      items: [
        { label: 'Introduction', href: '#introduction' },
        {
          label: 'Setup',
          children: [
            { label: 'Install', href: '#install', current: true },
            { label: 'Configure', href: '#configure' },
          ],
        },
        { label: 'FAQ', href: '#faq' },
      ],
    },
    html: '',
  },
];
