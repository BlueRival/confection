import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Source with a date',
    html: '<p class="bx-slide-source-line"><span class="bx-slide-source-line__label">Source:</span> Cloud billing export, October 31, 2026</p>',
  },
  {
    name: 'Two sources',
    html: '<p class="bx-slide-source-line"><span class="bx-slide-source-line__label">Source:</span> Cloud billing export and security findings report, October 31, 2026</p>',
  },
  {
    name: 'Note label on a brand strip',
    html: '<div class="bx-page-header-block"><div class="bx-page-header-block__bar"><div class="bx-container"><p class="bx-slide-source-line bx-slide-source-line--on-brand"><span class="bx-slide-source-line__label">Note:</span> Figures are rounded to the nearest thousand.</p></div></div></div>',
  },
];
