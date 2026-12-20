import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Five sections',
    tag: 'cf-bottom-navigation',
    html: '',
    settings: {
      items: [
        { label: 'Home', href: '#home', icon: 'home' },
        { label: 'Projects', href: '#projects', icon: 'folder', current: true },
        { label: 'Reports', href: '#reports', icon: 'chart' },
        { label: 'Team', href: '#team', icon: 'users' },
        { label: 'Settings', href: '#settings', icon: 'settings' },
      ],
    },
  },
  {
    name: 'Three sections, named',
    tag: 'cf-bottom-navigation',
    html: '',
    settings: {
      label: 'Orders',
      items: [
        { label: 'Open', href: '#open', icon: 'folder-open', current: true },
        { label: 'Receipts', href: '#receipts', icon: 'receipt' },
        { label: 'History', href: '#history', icon: 'history' },
      ],
    },
  },
  {
    name: 'Long names',
    tag: 'cf-bottom-navigation',
    html: '',
    settings: {
      items: [
        { label: 'Home', href: '#home', icon: 'home', current: true },
        { label: 'Open requests', href: '#requests', icon: 'document' },
        { label: 'Payments', href: '#payments', icon: 'receipt' },
        { label: 'Account settings', href: '#account', icon: 'settings' },
      ],
    },
  },
];
