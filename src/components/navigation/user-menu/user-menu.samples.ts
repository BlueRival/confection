import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'Profile', value: 'profile', icon: 'person' },
  { label: 'Settings', value: 'settings', icon: 'settings' },
  { label: 'Help', value: 'help', icon: 'help' },
  { label: 'Sign out', value: 'sign-out', icon: 'log-out', divider: true },
];

export const samples: readonly Sample[] = [
  {
    name: 'Menu open with name and account',
    tag: 'cf-user-menu',
    settings: { name: 'Jordan Rivera', account: 'Records team', items, open: true },
    html: '',
  },
  {
    name: 'Avatar only, open',
    tag: 'cf-user-menu',
    settings: { name: 'Sam Patel', account: 'storefront-prod', avatarOnly: true, open: true },
    html: '',
  },
  { name: 'Closed with the default actions', tag: 'cf-user-menu', settings: { name: 'Alex Morgan', account: 'Operations' }, html: '' },
];
