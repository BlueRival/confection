import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Approved document",
    html: `<div class="bx-running-header-and-footer bx-running-header-and-footer--preview">
  <header class="bx-running-header-and-footer__header"><span class="bx-running-header-and-footer__start">Quarterly cost report</span><span class="bx-running-header-and-footer__end">Policy</span></header>
  <div class="bx-running-header-and-footer__body"><div class="bx-document-control-block"><dl class="bx-document-control-block__facts">
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Document ID</dt><dd class="bx-document-control-block__value bx-document-control-block__value--figure">PLAT-STD-007</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Version</dt><dd class="bx-document-control-block__value bx-document-control-block__value--figure">1.2</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Status</dt><dd class="bx-document-control-block__value bx-document-control-block__value--approved">Approved</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Effective date</dt><dd class="bx-document-control-block__value">November 16, 2026</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Owner</dt><dd class="bx-document-control-block__value">Records office platform team lead</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Approved by</dt><dd class="bx-document-control-block__value">Chief Information Security Officer</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Next review</dt><dd class="bx-document-control-block__value">November 16, 2027</dd></div>
</dl></div></div>
  <footer class="bx-running-header-and-footer__footer"><span class="bx-running-header-and-footer__start">Internal</span><span class="bx-running-header-and-footer__end"><span class="bx-page-number"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">5</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">24</span></span></span></footer>
</div>`,
  },
  {
    name: "Draft document",
    html: `<div class="bx-running-header-and-footer bx-running-header-and-footer--preview">
  <header class="bx-running-header-and-footer__header"><span class="bx-running-header-and-footer__start">Quarterly cost report</span><span class="bx-running-header-and-footer__end">Policy</span></header>
  <div class="bx-running-header-and-footer__body"><div class="bx-document-control-block"><dl class="bx-document-control-block__facts">
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Document ID</dt><dd class="bx-document-control-block__value bx-document-control-block__value--figure">PLAT-STD-007</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Version</dt><dd class="bx-document-control-block__value bx-document-control-block__value--figure">0.3</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Status</dt><dd class="bx-document-control-block__value bx-document-control-block__value--draft">Draft</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Effective date</dt><dd class="bx-document-control-block__value">Not set</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Owner</dt><dd class="bx-document-control-block__value">Records office platform team lead</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Approved by</dt><dd class="bx-document-control-block__value">Not yet approved</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Next review</dt><dd class="bx-document-control-block__value">Not set</dd></div>
</dl></div></div>
  <footer class="bx-running-header-and-footer__footer"><span class="bx-running-header-and-footer__start">Internal</span><span class="bx-running-header-and-footer__end"><span class="bx-page-number"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">5</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">24</span></span></span></footer>
</div>`,
  },
  {
    name: "Retired document in context",
    html: `<div class="bx-running-header-and-footer bx-running-header-and-footer--preview">
  <header class="bx-running-header-and-footer__header"><span class="bx-running-header-and-footer__start">Quarterly cost report</span><span class="bx-running-header-and-footer__end">Policy</span></header>
  <div class="bx-running-header-and-footer__body"><div class="bx-stack"><p class="bx-eyebrow-label">Records office</p><h1 class="bx-heading bx-heading--headline-lg">Project labeling standard</h1><div class="bx-document-control-block"><dl class="bx-document-control-block__facts">
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Document ID</dt><dd class="bx-document-control-block__value bx-document-control-block__value--figure">PLAT-STD-007</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Version</dt><dd class="bx-document-control-block__value bx-document-control-block__value--figure">1.2</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Status</dt><dd class="bx-document-control-block__value bx-document-control-block__value--retired">Retired</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Effective date</dt><dd class="bx-document-control-block__value">November 16, 2026</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Owner</dt><dd class="bx-document-control-block__value">Records office platform team lead</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Approved by</dt><dd class="bx-document-control-block__value">Chief Information Security Officer</dd></div>
  <div class="bx-document-control-block__fact"><dt class="bx-document-control-block__label">Next review</dt><dd class="bx-document-control-block__value">None</dd></div>
</dl></div><h2 class="bx-heading bx-heading--headline-sm"><span class="bx-section-number">1</span> Purpose</h2><p class="bx-paragraph">This standard sets the labels that every project must carry so that cost and ownership can be reported by department.</p></div></div>
  <footer class="bx-running-header-and-footer__footer"><span class="bx-running-header-and-footer__start">Internal</span><span class="bx-running-header-and-footer__end"><span class="bx-page-number"><span class="bx-page-number__label">Page </span><span class="bx-page-number__current">5</span><span class="bx-page-number__separator"> of </span><span class="bx-page-number__total">24</span></span></span></footer>
</div>`,
  },
];
