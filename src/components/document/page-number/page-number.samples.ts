import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Page number with total",
    html: `<p class="bx-page-number"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">3</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">12</span></p>`,
  },
  {
    name: "Short page number",
    html: `<p class="bx-page-number"><span class="bx-page-number__current">3</span></p>`,
  },
  {
    name: "Tabular page numbers in footers",
    html: `<div class="bx-container"><div class="bx-stack"><footer class="bx-running-header-and-footer__footer"><p class="bx-running-header-and-footer__start">Internal</p><div class="bx-running-header-and-footer__end"><p class="bx-page-number bx-page-number--tabular"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">1</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">12</span></p></div></footer><footer class="bx-running-header-and-footer__footer"><p class="bx-running-header-and-footer__start">Internal</p><div class="bx-running-header-and-footer__end"><p class="bx-page-number bx-page-number--tabular"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">2</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">12</span></p></div></footer><footer class="bx-running-header-and-footer__footer"><p class="bx-running-header-and-footer__start">Internal</p><div class="bx-running-header-and-footer__end"><p class="bx-page-number bx-page-number--tabular"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">10</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">12</span></p></div></footer><footer class="bx-running-header-and-footer__footer"><p class="bx-running-header-and-footer__start">Internal</p><div class="bx-running-header-and-footer__end"><p class="bx-page-number bx-page-number--tabular"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">11</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">12</span></p></div></footer></div></div>`,
  },
];
