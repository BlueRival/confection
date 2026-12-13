import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Footer with name and number',
    html: '<footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud security posture, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number">12</p></div></footer>',
  },
  {
    name: 'Footer with a long name',
    html: '<footer class="cf-slide-footer"><p class="cf-slide-footer__name">Greenfield cloud platform: 2026 progress report for the steering committee</p><div class="cf-slide-footer__number"><p class="cf-slide-number">4</p></div></footer>',
  },
  {
    name: 'Footer on a brand strip',
    html: '<div class="cf-page-header-block"><div class="cf-page-header-block__bar"><div class="cf-container"><footer class="cf-slide-footer cf-slide-footer--on-brand"><p class="cf-slide-footer__name">Cloud security posture, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number cf-slide-number--on-brand">12</p></div></footer></div></div></div>',
  },
];
