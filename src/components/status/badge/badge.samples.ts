import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  { name: 'Neutral, subtle and solid', html: '<span class="bx-badge">Archived</span> <span class="bx-badge bx-badge--solid">12</span>' },
  { name: 'Success and warning', html: '<span class="bx-badge bx-badge--success">Approved</span> <span class="bx-badge bx-badge--warning bx-badge--solid">7</span>' },
  { name: 'Error, info, and brand', html: '<span class="bx-badge bx-badge--error">Blocked</span> <span class="bx-badge bx-badge--info">Read only</span> <span class="bx-badge bx-badge--brand bx-badge--solid">Beta</span>' },
];
