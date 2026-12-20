import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Page number with total',
    html: `<p class="cf-page-number"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">3</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">12</span></p>`,
  },
  {
    name: 'Short page number',
    html: `<p class="cf-page-number"><span class="cf-page-number__current">3</span></p>`,
  },
  {
    name: 'Tabular page numbers in footers',
    html: `<div class="cf-container"><div class="cf-stack"><footer class="cf-running-header-and-footer__footer"><p class="cf-running-header-and-footer__start">Internal</p><div class="cf-running-header-and-footer__end"><p class="cf-page-number cf-page-number--tabular"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">1</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">12</span></p></div></footer><footer class="cf-running-header-and-footer__footer"><p class="cf-running-header-and-footer__start">Internal</p><div class="cf-running-header-and-footer__end"><p class="cf-page-number cf-page-number--tabular"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">2</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">12</span></p></div></footer><footer class="cf-running-header-and-footer__footer"><p class="cf-running-header-and-footer__start">Internal</p><div class="cf-running-header-and-footer__end"><p class="cf-page-number cf-page-number--tabular"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">10</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">12</span></p></div></footer><footer class="cf-running-header-and-footer__footer"><p class="cf-running-header-and-footer__start">Internal</p><div class="cf-running-header-and-footer__end"><p class="cf-page-number cf-page-number--tabular"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">11</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">12</span></p></div></footer></div></div>`,
  },
];
