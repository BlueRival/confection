import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Short number',
    html: '<footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number"><span class="cf-slide-number__current">7</span></p></div></footer>',
  },
  {
    name: 'Number with total',
    html: '<footer class="cf-slide-footer"><p class="cf-slide-footer__name">Cloud platform briefing, October 2026</p><div class="cf-slide-footer__number"><p class="cf-slide-number"><span class="cf-slide-number__current">7</span><span class="cf-slide-number__separator"> of </span><span class="cf-slide-number__total">24</span></p></div></footer>',
  },
  {
    name: 'On a brand strip',
    html: '<div class="cf-page-header-block"><div class="cf-page-header-block__bar"><div class="cf-container"><div class="cf-cluster"><p class="cf-slide-number cf-slide-number--on-brand"><span class="cf-slide-number__current">12</span><span class="cf-slide-number__separator"> of </span><span class="cf-slide-number__total">24</span></p></div></div></div></div>',
  },
];
