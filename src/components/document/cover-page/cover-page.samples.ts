import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Standard cover",
    html: `<div class="bx-document-page__canvas"><section class="bx-document-page bx-cover-page" aria-label="Cover page">
  
  <div class="bx-document-page__body bx-cover-page__body"><div class="bx-cover-page__logo"><svg width="64" height="64" viewBox="0 0 48 48" role="img" aria-label="Logo"><rect width="48" height="48" rx="10" style="fill: var(--bx-color-dataviz-categorical-1)"></rect><circle cx="24" cy="24" r="11" style="fill: none; stroke: var(--bx-color-text-on-brand); stroke-width: 5"></circle><circle cx="24" cy="24" r="3" style="fill: var(--bx-color-text-on-brand)"></circle></svg></div><header class="bx-cover-page__title-area"><p class="bx-cover-page__eyebrow">Records office</p><h1 class="bx-cover-page__title">Quarterly platform report</h1><p class="bx-cover-page__subtitle">Spend, security findings, and recommendations for July 1 to September 30, 2026, with a decision on a virtual machine commitment.</p></header><dl class="bx-cover-page__facts"><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Date</dt><dd class="bx-cover-page__value">October 30, 2026</dd></div><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Version</dt><dd class="bx-cover-page__value">1.0</dd></div><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Classification</dt><dd class="bx-cover-page__value">Internal</dd></div><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Prepared by</dt><dd class="bx-cover-page__value">Records office platform team</dd></div></dl></div>
  
</section></div>`,
  },
  {
    name: "Brand cover",
    html: `<div class="bx-document-page__canvas"><section class="bx-document-page bx-cover-page bx-cover-page--brand" aria-label="Cover page">
  
  <div class="bx-document-page__body bx-cover-page__body"><div class="bx-cover-page__logo"><svg width="64" height="64" viewBox="0 0 48 48" role="img" aria-label="Logo"><rect width="48" height="48" rx="10" style="fill: var(--bx-color-dataviz-categorical-1)"></rect><circle cx="24" cy="24" r="11" style="fill: none; stroke: var(--bx-color-text-on-brand); stroke-width: 5"></circle><circle cx="24" cy="24" r="3" style="fill: var(--bx-color-text-on-brand)"></circle></svg></div><header class="bx-cover-page__title-area"><p class="bx-cover-page__eyebrow">Records office</p><h1 class="bx-cover-page__title">Annual security report</h1><p class="bx-cover-page__subtitle">Open findings, fixes, and plans for 2027.</p></header><dl class="bx-cover-page__facts"><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Date</dt><dd class="bx-cover-page__value">January 12, 2027</dd></div><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Version</dt><dd class="bx-cover-page__value">1.0</dd></div><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Classification</dt><dd class="bx-cover-page__value">Confidential</dd></div><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Prepared by</dt><dd class="bx-cover-page__value">Security operations team</dd></div></dl></div>
  
</section></div>`,
  },
  {
    name: "Cover of a public report",
    html: `<div class="bx-document-page__canvas"><section class="bx-document-page bx-cover-page" aria-label="Cover page">
  
  <div class="bx-document-page__body bx-cover-page__body"><div class="bx-cover-page__logo"><svg width="64" height="64" viewBox="0 0 48 48" role="img" aria-label="Logo"><rect width="48" height="48" rx="10" style="fill: var(--bx-color-dataviz-categorical-1)"></rect><circle cx="24" cy="24" r="11" style="fill: none; stroke: var(--bx-color-text-on-brand); stroke-width: 5"></circle><circle cx="24" cy="24" r="3" style="fill: var(--bx-color-text-on-brand)"></circle></svg></div><header class="bx-cover-page__title-area"><p class="bx-cover-page__eyebrow">Library district</p><h1 class="bx-cover-page__title">Digital access study</h1><p class="bx-cover-page__subtitle">How residents use library services online.</p></header><dl class="bx-cover-page__facts"><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Date</dt><dd class="bx-cover-page__value">March 3, 2027</dd></div><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Version</dt><dd class="bx-cover-page__value">2.1</dd></div><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Classification</dt><dd class="bx-cover-page__value">Public</dd></div><div class="bx-cover-page__fact"><dt class="bx-cover-page__label">Prepared by</dt><dd class="bx-cover-page__value">Research group</dd></div></dl></div>
  
</section></div>`,
  },
];
