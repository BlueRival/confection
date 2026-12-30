import type { Sample, SampleValue } from '../../../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'Edit', value: 'edit', icon: 'edit' },
  { label: 'Duplicate', value: 'duplicate', icon: 'copy' },
  { label: 'Share', value: 'share', icon: 'link', disabled: true },
  {
    label: 'Export as',
    icon: 'download',
    children: [
      { label: 'PDF', value: 'pdf' },
      { label: 'Word', value: 'word' },
    ],
  },
  { label: 'Delete', value: 'delete', icon: 'trash', warning: true, divider: true },
];

const view: SampleValue[] = [
  { label: 'Show totals', value: 'totals', type: 'checkbox', checked: true, shortcut: 'Alt+T', heading: 'Columns' },
  { label: 'Show notes', value: 'notes', type: 'checkbox' },
  { label: 'Newest first', value: 'newest', type: 'radio', checked: true, heading: 'Order', divider: true },
  { label: 'Oldest first', value: 'oldest', type: 'radio' },
];

const account: SampleValue[] = [
  { label: 'Profile', value: 'profile', icon: 'person' },
  { label: 'Settings', value: 'settings', icon: 'settings' },
  { label: 'Sign out', value: 'sign-out', icon: 'log-out', divider: true },
];

export const samples: readonly Sample[] = [
  { name: 'Secondary menu, open', tag: 'cf-dropdown-menu', settings: { label: 'Actions', items, open: true }, html: '' },
  {
    name: 'Primary large menu of choices with an icon, aligned to the end, open',
    tag: 'cf-dropdown-menu',
    settings: { label: 'View', iconStart: 'eye', variant: 'primary', size: 'lg', align: 'end', open: true, items: view },
    html: '',
  },
  {
    name: 'An avatar and a name open the menu, with content above the items',
    tag: 'cf-dropdown-menu',
    settings: { variant: 'plain', open: true, items: account },
    html: `<span slot="trigger" class="cf-cluster">
  <cf-avatar name="Jordan Rivera" size="sm" decorative></cf-avatar>
  <span class="cf-label-text">Jordan Rivera</span>
</span>
<div slot="header" class="cf-stack cf-stack--tight">
  <span class="cf-label-text cf-label-text--lg">Jordan Rivera</span>
  <span class="cf-helper-text">Records team</span>
</div>`,
  },
];
