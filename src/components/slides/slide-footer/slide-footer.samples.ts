import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Footer with name and number',
    html: '<footer class="bx-slide-footer"><p class="bx-slide-footer__name">Cloud security posture, October 2026</p><div class="bx-slide-footer__number"><p class="bx-slide-number">12</p></div></footer>',
  },
  {
    name: 'Footer with a long name',
    html: '<footer class="bx-slide-footer"><p class="bx-slide-footer__name">Greenfield cloud platform: 2026 progress report for the steering committee</p><div class="bx-slide-footer__number"><p class="bx-slide-number">4</p></div></footer>',
  },
  {
    name: 'Footer on a brand strip',
    html: '<div class="bx-page-header-block"><div class="bx-page-header-block__bar"><div class="bx-container"><footer class="bx-slide-footer bx-slide-footer--on-brand"><p class="bx-slide-footer__name">Cloud security posture, October 2026</p><div class="bx-slide-footer__number"><p class="bx-slide-number bx-slide-number--on-brand">12</p></div></footer></div></div></div>',
  },
];
