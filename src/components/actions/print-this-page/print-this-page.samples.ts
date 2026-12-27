import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Default label',
    tag: 'cf-print-this-page',
    html: '',
  },
  {
    name: 'Only the icon, small, with another text',
    tag: 'cf-print-this-page',
    settings: { show: 'icon', label: 'Print your confirmation', variant: 'tertiary', size: 'sm' },
    html: '',
  },
  {
    name: 'Inside a confirmation card',
    html: '<cf-card><div class="cf-stack"><p class="cf-eyebrow-label">Records team</p><h2 class="cf-section-heading">Your renewal is confirmed</h2><cf-key-value-list><cf-key-value-list-row label="Reference number">REC-2026-048213</cf-key-value-list-row><cf-key-value-list-row label="Renewed on">October 31, 2026</cf-key-value-list-row><cf-key-value-list-row label="Valid through">October 31, 2027</cf-key-value-list-row></cf-key-value-list><p class="cf-paragraph cf-body-text">Print this page and keep it with your records.</p><div class="cf-cluster"><cf-print-this-page></cf-print-this-page></div></div></cf-card>',
  },
];
