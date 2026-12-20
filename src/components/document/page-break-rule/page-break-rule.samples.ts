import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Block kept together',
    html: `<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header"><span class="cf-running-header-and-footer__start">Quarterly cost report</span><span class="cf-running-header-and-footer__end">Labeling</span></header>
  <div class="cf-running-header-and-footer__body"><div class="cf-page-break-rule cf-page-break-rule--keep-together cf-page-break-rule--annotated"><p class="cf-page-break-rule__marker">Kept together on one page</p><div class="cf-callout cf-callout--neutral"><div class="cf-callout__content"><p class="cf-callout__title">Required labels</p><p class="cf-callout__body">Every project must carry the labels department, workload, environment, cost-center, and owner-group.</p></div></div></div></div>
  <footer class="cf-running-header-and-footer__footer"><span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">24</span></span></span></footer>
</div>`,
  },
  {
    name: 'Heading kept with next block',
    html: `<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header"><span class="cf-running-header-and-footer__start">Quarterly cost report</span><span class="cf-running-header-and-footer__end">Labeling</span></header>
  <div class="cf-running-header-and-footer__body"><div class="cf-stack"><h2 class="cf-heading cf-page-break-rule cf-page-break-rule--keep-with-next">Labeling requirements</h2><div class="cf-page-break-rule cf-page-break-rule--keep-with-next cf-page-break-rule--annotated"><p class="cf-page-break-rule__marker">Kept with the block after it</p><div class="cf-callout cf-callout--neutral"><div class="cf-callout__content"><p class="cf-callout__title">Required labels</p><p class="cf-callout__body">Every project must carry the labels department, workload, environment, cost-center, and owner-group.</p></div></div></div></div></div>
  <footer class="cf-running-header-and-footer__footer"><span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">24</span></span></span></footer>
</div>`,
  },
  {
    name: 'Blocks that start and end a page',
    html: `<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header"><span class="cf-running-header-and-footer__start">Quarterly cost report</span><span class="cf-running-header-and-footer__end">Labeling</span></header>
  <div class="cf-running-header-and-footer__body"><div class="cf-stack"><div class="cf-page-break-rule cf-page-break-rule--start-new-page cf-page-break-rule--annotated"><p class="cf-page-break-rule__marker">Starts a new page</p><div class="cf-callout cf-callout--neutral"><div class="cf-callout__content"><p class="cf-callout__title">Appendix A starts on a new page</p><p class="cf-callout__body">Appendix A lists the approved label values for each department.</p></div></div></div><div class="cf-page-break-rule cf-page-break-rule--end-page cf-page-break-rule--annotated"><p class="cf-page-break-rule__marker">Ends the page</p><div class="cf-callout cf-callout--neutral"><div class="cf-callout__content"><p class="cf-callout__title">The page ends here</p><p class="cf-callout__body">The next block starts on a new page.</p></div></div></div></div></div>
  <footer class="cf-running-header-and-footer__footer"><span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">24</span></span></span></footer>
</div>`,
  },
];
