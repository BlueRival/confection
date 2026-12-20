import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Neutral, subtle and solid', html: '<span class="cf-badge">Archived</span> <span class="cf-badge cf-badge--solid">12</span>' },
  {
    name: 'Success and warning',
    html: '<span class="cf-badge cf-badge--success">Approved</span> <span class="cf-badge cf-badge--warning cf-badge--solid">7</span>',
  },
  {
    name: 'Error, info, and brand',
    html: '<span class="cf-badge cf-badge--error">Blocked</span> <span class="cf-badge cf-badge--info">Read only</span> <span class="cf-badge cf-badge--brand cf-badge--solid">Beta</span>',
  },
];
