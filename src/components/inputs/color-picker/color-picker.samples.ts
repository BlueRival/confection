import type { Sample } from '../../../../spec-support/sample.ts';

const COLORS = [
  { value: '#c62828', label: 'Brick red' },
  { value: '#ef6c00', label: 'Orange' },
  { value: '#f9a825', label: 'Amber' },
  { value: '#2e7d32', label: 'Forest green' },
  { value: '#00838f', label: 'Teal' },
  { value: '#1565c0', label: 'Blue' },
  { value: '#6a1b9a', label: 'Purple' },
  { value: '#546e7a', label: 'Slate' },
];

export const samples: readonly Sample[] = [
  {
    name: 'Colors to choose from, open',
    tag: 'cf-color-picker',
    settings: { label: 'Label color', hint: 'The color marks the label in every list.', value: '#1565c0', colors: COLORS, open: true },
    html: '',
  },
  {
    name: 'With opacity, in the page',
    tag: 'cf-color-picker',
    settings: { label: 'Highlight color', hint: 'The text under the highlight stays visible.', value: '#f9a82580', opacity: true, inline: true },
    html: '',
  },
  {
    name: 'With an error',
    tag: 'cf-color-picker',
    settings: { label: 'Team color', required: true, error: 'Choose a color for the team.', colors: COLORS },
    html: '',
  },
];
