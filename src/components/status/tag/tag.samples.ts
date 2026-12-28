import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Solid, for the stage of a service',
    html: '<cf-card variant="subtle"><p class="cf-body-text"><cf-tag variant="brand" solid label="Beta"></cf-tag> This is a new service. Your feedback will help us improve it. <cf-link href="#feedback">Send feedback about the request form</cf-link></p></cf-card>',
  },
  {
    name: 'Brand, with an icon and a remove button',
    tag: 'cf-tag',
    settings: { variant: 'brand', label: 'Records team', iconName: 'shield', removable: true },
    html: '',
  },
  { name: 'Neutral, with an icon and a click', tag: 'cf-tag', settings: { label: 'Due in March', iconName: 'calendar', clickable: true }, html: '' },
];
