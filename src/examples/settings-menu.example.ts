import type { Example, SampleValue } from '../../spec-support/sample.ts';

const items: SampleValue[] = [
  { label: 'Compact rows', value: 'compact', type: 'checkbox', checked: true, heading: 'Display' },
  { label: 'Show weekends', value: 'weekends', type: 'checkbox' },
  { label: 'Light', value: 'light', type: 'radio', heading: 'Theme', divider: true },
  { label: 'Dark', value: 'dark', type: 'radio' },
  { label: 'Same as the device', value: 'system', type: 'radio', checked: true },
  {
    label: 'Language',
    divider: true,
    children: [
      { label: 'English', value: 'en', type: 'radio', checked: true },
      { label: 'Spanish', value: 'es', type: 'radio' },
    ],
  },
  { label: 'All settings', value: 'all', divider: true },
];

export const example: Example = {
  title: 'Settings menu',
  group: 'Navigation',
  description:
    'A few settings that a person changes often, behind one icon in a header or a toolbar. It is a `dropdown-menu` with `show="icon"`: settings that go on and off are checkboxes, one choice out of a few is a group of radios, and the last item goes to the page with every setting. The page listens for `cf-select` and applies each choice.',
  samples: [
    {
      name: 'With a label, small, closed',
      tag: 'cf-dropdown-menu',
      settings: { label: 'View settings', iconStart: 'sliders', size: 'sm', align: 'end', items },
      html: '',
    },
    {
      name: 'Behind the settings icon, open',
      tag: 'cf-dropdown-menu',
      settings: { label: 'Settings', show: 'icon', iconStart: 'settings', variant: 'tertiary', open: true, items },
      html: '',
    },
  ],
};
