import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Section number in a heading',
    html: `<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header"><span class="cf-running-header-and-footer__start">Quarterly cost report</span><span class="cf-running-header-and-footer__end">Requirements</span></header>
  <div class="cf-running-header-and-footer__body"><h2 class="cf-heading"><span class="cf-section-number">4.2</span> Required labels</h2></div>
  <footer class="cf-running-header-and-footer__footer"><span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">24</span></span></span></footer>
</div>`,
  },
  {
    name: 'Aligned section numbers',
    html: `<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header"><span class="cf-running-header-and-footer__start">Quarterly cost report</span><span class="cf-running-header-and-footer__end">Contents</span></header>
  <div class="cf-running-header-and-footer__body"><div class="cf-stack cf-stack--tight"><h3 class="cf-heading cf-heading--title-lg"><span class="cf-section-number cf-section-number--aligned">1</span> Purpose</h3><h3 class="cf-heading cf-heading--title-lg"><span class="cf-section-number cf-section-number--aligned">2</span> Scope</h3><h3 class="cf-heading cf-heading--title-lg"><span class="cf-section-number cf-section-number--aligned">3</span> Definitions</h3><h3 class="cf-heading cf-heading--title-lg"><span class="cf-section-number cf-section-number--aligned">4</span> Requirements</h3><h3 class="cf-heading cf-heading--title-lg"><span class="cf-section-number cf-section-number--aligned">10</span> Revision history</h3></div></div>
  <footer class="cf-running-header-and-footer__footer"><span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">24</span></span></span></footer>
</div>`,
  },
  {
    name: 'Section numbers in a document',
    html: `<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header"><span class="cf-running-header-and-footer__start">Quarterly cost report</span><span class="cf-running-header-and-footer__end">Requirements</span></header>
  <div class="cf-running-header-and-footer__body"><div class="cf-stack"><h2 class="cf-heading"><span class="cf-section-number">4</span> Requirements</h2><h3 class="cf-heading cf-heading--headline-sm"><span class="cf-section-number">4.1</span> Labels</h3><p class="cf-paragraph">Every project must have the labels department, workload, environment, cost-center, and owner-group (see clause <span class="cf-section-number">4.2</span> for the values).</p><h3 class="cf-heading cf-heading--headline-sm"><span class="cf-section-number">4.2</span> Label values</h3><p class="cf-paragraph">The platform team must publish the allowed values of each label.</p></div></div>
  <footer class="cf-running-header-and-footer__footer"><span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">24</span></span></span></footer>
</div>`,
  },
];
