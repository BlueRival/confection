import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Short number',
    html: '<footer class="bx-slide-footer"><p class="bx-slide-footer__name">Cloud platform briefing, October 2026</p><div class="bx-slide-footer__number"><p class="bx-slide-number"><span class="bx-slide-number__current">7</span></p></div></footer>',
  },
  {
    name: 'Number with total',
    html: '<footer class="bx-slide-footer"><p class="bx-slide-footer__name">Cloud platform briefing, October 2026</p><div class="bx-slide-footer__number"><p class="bx-slide-number"><span class="bx-slide-number__current">7</span><span class="bx-slide-number__separator"> of </span><span class="bx-slide-number__total">24</span></p></div></footer>',
  },
  {
    name: 'On a brand strip',
    html: '<div class="bx-page-header-block"><div class="bx-page-header-block__bar"><div class="bx-container"><div class="bx-cluster"><p class="bx-slide-number bx-slide-number--on-brand"><span class="bx-slide-number__current">12</span><span class="bx-slide-number__separator"> of </span><span class="bx-slide-number__total">24</span></p></div></div></div></div>',
  },
];
