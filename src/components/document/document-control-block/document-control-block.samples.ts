import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Approved document",
    html: `<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header"><span class="cf-running-header-and-footer__start">Quarterly cost report</span><span class="cf-running-header-and-footer__end">Policy</span></header>
  <div class="cf-running-header-and-footer__body"><div class="cf-document-control-block"><dl class="cf-document-control-block__facts">
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Document ID</dt><dd class="cf-document-control-block__value cf-document-control-block__value--figure">PLAT-STD-007</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Version</dt><dd class="cf-document-control-block__value cf-document-control-block__value--figure">1.2</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Status</dt><dd class="cf-document-control-block__value cf-document-control-block__value--approved">Approved</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Effective date</dt><dd class="cf-document-control-block__value">November 16, 2026</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Owner</dt><dd class="cf-document-control-block__value">Records office platform team lead</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Approved by</dt><dd class="cf-document-control-block__value">Chief Information Security Officer</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Next review</dt><dd class="cf-document-control-block__value">November 16, 2027</dd></div>
</dl></div></div>
  <footer class="cf-running-header-and-footer__footer"><span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">24</span></span></span></footer>
</div>`,
  },
  {
    name: "Draft document",
    html: `<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header"><span class="cf-running-header-and-footer__start">Quarterly cost report</span><span class="cf-running-header-and-footer__end">Policy</span></header>
  <div class="cf-running-header-and-footer__body"><div class="cf-document-control-block"><dl class="cf-document-control-block__facts">
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Document ID</dt><dd class="cf-document-control-block__value cf-document-control-block__value--figure">PLAT-STD-007</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Version</dt><dd class="cf-document-control-block__value cf-document-control-block__value--figure">0.3</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Status</dt><dd class="cf-document-control-block__value cf-document-control-block__value--draft">Draft</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Effective date</dt><dd class="cf-document-control-block__value">Not set</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Owner</dt><dd class="cf-document-control-block__value">Records office platform team lead</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Approved by</dt><dd class="cf-document-control-block__value">Not yet approved</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Next review</dt><dd class="cf-document-control-block__value">Not set</dd></div>
</dl></div></div>
  <footer class="cf-running-header-and-footer__footer"><span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">24</span></span></span></footer>
</div>`,
  },
  {
    name: "Retired document in context",
    html: `<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header"><span class="cf-running-header-and-footer__start">Quarterly cost report</span><span class="cf-running-header-and-footer__end">Policy</span></header>
  <div class="cf-running-header-and-footer__body"><div class="cf-stack"><p class="cf-eyebrow-label">Records office</p><h1 class="cf-heading cf-heading--headline-lg">Project labeling standard</h1><div class="cf-document-control-block"><dl class="cf-document-control-block__facts">
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Document ID</dt><dd class="cf-document-control-block__value cf-document-control-block__value--figure">PLAT-STD-007</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Version</dt><dd class="cf-document-control-block__value cf-document-control-block__value--figure">1.2</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Status</dt><dd class="cf-document-control-block__value cf-document-control-block__value--retired">Retired</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Effective date</dt><dd class="cf-document-control-block__value">November 16, 2026</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Owner</dt><dd class="cf-document-control-block__value">Records office platform team lead</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Approved by</dt><dd class="cf-document-control-block__value">Chief Information Security Officer</dd></div>
  <div class="cf-document-control-block__fact"><dt class="cf-document-control-block__label">Next review</dt><dd class="cf-document-control-block__value">None</dd></div>
</dl></div><h2 class="cf-heading cf-heading--headline-sm"><span class="cf-section-number">1</span> Purpose</h2><p class="cf-paragraph">This standard sets the labels that every project must carry so that cost and ownership can be reported by department.</p></div></div>
  <footer class="cf-running-header-and-footer__footer"><span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">5</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">24</span></span></span></footer>
</div>`,
  },
];
