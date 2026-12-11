import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Block kept together",
    html: `<div class="bx-running-header-and-footer bx-running-header-and-footer--preview">
  <header class="bx-running-header-and-footer__header"><span class="bx-running-header-and-footer__start">Quarterly cost report</span><span class="bx-running-header-and-footer__end">Labeling</span></header>
  <div class="bx-running-header-and-footer__body"><div class="bx-page-break-rule bx-page-break-rule--keep-together bx-page-break-rule--annotated"><p class="bx-page-break-rule__marker">Kept together on one page</p><div class="bx-callout bx-callout--neutral"><div class="bx-callout__content"><p class="bx-callout__title">Required labels</p><p class="bx-callout__body">Every project must carry the labels department, workload, environment, cost-center, and owner-group.</p></div></div></div></div>
  <footer class="bx-running-header-and-footer__footer"><span class="bx-running-header-and-footer__start">Internal</span><span class="bx-running-header-and-footer__end"><span class="bx-page-number"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">5</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">24</span></span></span></footer>
</div>`,
  },
  {
    name: "Heading kept with next block",
    html: `<div class="bx-running-header-and-footer bx-running-header-and-footer--preview">
  <header class="bx-running-header-and-footer__header"><span class="bx-running-header-and-footer__start">Quarterly cost report</span><span class="bx-running-header-and-footer__end">Labeling</span></header>
  <div class="bx-running-header-and-footer__body"><div class="bx-stack"><h2 class="bx-heading bx-page-break-rule bx-page-break-rule--keep-with-next">Labeling requirements</h2><div class="bx-page-break-rule bx-page-break-rule--keep-with-next bx-page-break-rule--annotated"><p class="bx-page-break-rule__marker">Kept with the block after it</p><div class="bx-callout bx-callout--neutral"><div class="bx-callout__content"><p class="bx-callout__title">Required labels</p><p class="bx-callout__body">Every project must carry the labels department, workload, environment, cost-center, and owner-group.</p></div></div></div></div></div>
  <footer class="bx-running-header-and-footer__footer"><span class="bx-running-header-and-footer__start">Internal</span><span class="bx-running-header-and-footer__end"><span class="bx-page-number"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">5</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">24</span></span></span></footer>
</div>`,
  },
  {
    name: "Blocks that start and end a page",
    html: `<div class="bx-running-header-and-footer bx-running-header-and-footer--preview">
  <header class="bx-running-header-and-footer__header"><span class="bx-running-header-and-footer__start">Quarterly cost report</span><span class="bx-running-header-and-footer__end">Labeling</span></header>
  <div class="bx-running-header-and-footer__body"><div class="bx-stack"><div class="bx-page-break-rule bx-page-break-rule--start-new-page bx-page-break-rule--annotated"><p class="bx-page-break-rule__marker">Starts a new page</p><div class="bx-callout bx-callout--neutral"><div class="bx-callout__content"><p class="bx-callout__title">Appendix A starts on a new page</p><p class="bx-callout__body">Appendix A lists the approved label values for each department.</p></div></div></div><div class="bx-page-break-rule bx-page-break-rule--end-page bx-page-break-rule--annotated"><p class="bx-page-break-rule__marker">Ends the page</p><div class="bx-callout bx-callout--neutral"><div class="bx-callout__content"><p class="bx-callout__title">The page ends here</p><p class="bx-callout__body">The next block starts on a new page.</p></div></div></div></div></div>
  <footer class="bx-running-header-and-footer__footer"><span class="bx-running-header-and-footer__start">Internal</span><span class="bx-running-header-and-footer__end"><span class="bx-page-number"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">5</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">24</span></span></span></footer>
</div>`,
  },
];
