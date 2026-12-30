import type { Example, SampleValue } from '../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'Profile', value: 'profile', icon: 'person' },
  { label: 'Settings', value: 'settings', icon: 'settings' },
  { label: 'Help', value: 'help', icon: 'help' },
  { label: 'Sign out', value: 'sign-out', icon: 'log-out', divider: true },
];

const HEADER = `<div slot="header" class="cf-stack cf-stack--tight">
  <span class="cf-label-text cf-label-text--lg">Jordan Rivera</span>
  <span class="cf-helper-text">Records team</span>
</div>`;

export const example: Example = {
  title: 'User menu',
  group: 'Navigation',
  description:
    'The menu of the person who is signed in, for the end of a header. It is a `dropdown-menu`: an `avatar` and the name stand in its `trigger` slot, `variant="plain"` leaves only them to see, and the name and the account stand above the items in the `header` slot. The page listens for `cf-select` and signs the person out when the value is `sign-out`.',
  samples: [
    {
      name: 'As a button with a frame, closed',
      tag: 'cf-dropdown-menu',
      settings: { variant: 'secondary', items },
      html: `<span slot="trigger" class="cf-cluster">
  <cf-avatar name="Alex Morgan" size="sm" decorative></cf-avatar>
  <span>Alex Morgan</span>
</span>`,
    },
    {
      name: 'Only the avatar, with a label that names the menu, closed',
      tag: 'cf-dropdown-menu',
      settings: { variant: 'plain', label: 'Account of Jordan Rivera', items },
      html: `<cf-avatar slot="trigger" name="Jordan Rivera" decorative></cf-avatar>
${HEADER}`,
    },
    {
      name: 'An avatar and the name open the menu, with the name and the account above the items',
      tag: 'cf-dropdown-menu',
      settings: { variant: 'plain', open: true, items },
      html: `<span slot="trigger" class="cf-cluster">
  <cf-avatar name="Jordan Rivera" size="sm" decorative></cf-avatar>
  <span class="cf-label-text">Jordan Rivera</span>
</span>
${HEADER}`,
    },
  ],
};
