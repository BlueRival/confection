import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Footer with name and number',
    html: '<footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud security posture, October 2026</p><p class="cf-slide-footer__number">12</p></footer>',
  },
  {
    name: 'Footer with a long name',
    html: '<footer class="cf-slide-footer"><p class="cf-slide-footer__name">Greenfield cloud platform: 2026 progress report for the steering committee</p><p class="cf-slide-footer__number">4</p></footer>',
  },
  {
    name: 'Footer on a brand strip',
    html: '<div class="cf-band cf-band--brand cf-band--tight"><div class="cf-container"><footer class="cf-slide-footer cf-slide-footer--on-brand"><p class="cf-slide-footer__name">Cloud security posture, October 2026</p><p class="cf-slide-footer__number">12</p></footer></div></div>',
  },
];
