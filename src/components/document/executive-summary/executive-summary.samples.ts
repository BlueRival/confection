import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Summary with a decision request',
    html: `<div class="cf-document-page__canvas"><section class="cf-document-page" aria-label="Page 3 of 26">
  <div class="cf-document-page__header"><div class="cf-running-header-and-footer__header"><p class="cf-running-header-and-footer__start">Quarterly platform report</p><p class="cf-running-header-and-footer__end">Executive summary</p></div></div>
  <div class="cf-document-page__body"><section class="cf-executive-summary" aria-labelledby="exec-summary-decision">
  <h1 class="cf-executive-summary__heading" id="exec-summary-decision">Executive summary</h1>
  <p class="cf-executive-summary__conclusion">Platform spend was $1,284,600 in the third quarter of 2026, which is 8.0 percent more than the second quarter and $34,600 under the approved budget. The platform team asks the Chief Technology Officer to decide by November 20, 2026 whether to commit to 12 months of virtual machine capacity.</p>
  <div class="cf-executive-summary__figures"><section class="cf-document-page__figures" aria-label="Key figures">
  <p class="cf-document-page__figures-period">Third quarter of 2026, compared with earlier periods</p>
  <ul class="cf-document-page__figure-list" role="list">
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Total spend</p><p class="cf-stat-block__value">$1.28M</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase of </span>8.0 percent</span><span class="cf-stat-block__context">since Q2 2026</span></p></div></li>
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Under budget</p><p class="cf-stat-block__value">$34.6K</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>Of $1.32M</span><span class="cf-stat-block__context">approved</span></p></div></li>
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Open findings</p><p class="cf-stat-block__value">154</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase of </span>2</span><span class="cf-stat-block__context">since September</span></p></div></li>
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Critical findings</p><p class="cf-stat-block__value">3</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease of </span>2</span><span class="cf-stat-block__context">since September</span></p></div></li>
  </ul>
</section></div>
  <ul class="cf-executive-summary__points">
    <li class="cf-executive-summary__point">The Water utility grew fastest, up 32.5 percent to $189,400, because 2 billing systems moved to the platform (Section 3).</li>
    <li class="cf-executive-summary__point">Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day target (Section 4).</li>
    <li class="cf-executive-summary__point">Four actions close 2 Critical and 10 High findings by January 15, 2027 (Section 5).</li>
  </ul>
  <div class="cf-executive-summary__decision"><section class="cf-decision-request" aria-labelledby="decision-question-short">
  <p class="cf-decision-request__eyebrow">Decision needed</p>
  <h2 class="cf-decision-request__question" id="decision-question-short">Do you approve a 12-month virtual machine commitment of $18,500 per month?</h2>
  <dl class="cf-decision-request__facts">
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Decision needed by</dt><dd class="cf-decision-request__value">November 20, 2026</dd></div>
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Decision maker</dt><dd class="cf-decision-request__value">Chief Technology Officer</dd></div>
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Requested by</dt><dd class="cf-decision-request__value">Records office platform team</dd></div>
  </dl>

  <p class="cf-decision-request__recommendation">The platform team recommends option A, because it saves about $61,000 and carries the lowest risk.</p>


</section></div>
  <p class="cf-executive-summary__meta">Prepared by the Records office platform team, October 30, 2026. Detail: Sections 1 to 6.</p>
</section></div>
  <div class="cf-document-page__footer"><div class="cf-running-header-and-footer__footer"><p class="cf-running-header-and-footer__start">Internal</p><p class="cf-running-header-and-footer__end"><span class="cf-page-number cf-page-number--tabular"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">3</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">26</span></span></p></div></div>
</section></div>`,
  },
  {
    name: 'Summary with a warning',
    html: `<div class="cf-document-page__canvas"><section class="cf-document-page" aria-label="Page 3 of 26">
  <div class="cf-document-page__header"><div class="cf-running-header-and-footer__header"><p class="cf-running-header-and-footer__start">Quarterly platform report</p><p class="cf-running-header-and-footer__end">Executive summary</p></div></div>
  <div class="cf-document-page__body"><section class="cf-executive-summary" aria-labelledby="exec-summary-status">
  <h1 class="cf-executive-summary__heading" id="exec-summary-status">Executive summary</h1>
  <p class="cf-executive-summary__conclusion">Platform spend was $1,284,600 in the third quarter of 2026, which is 8.0 percent more than the second quarter and $34,600 under the approved budget. The platform team asks the Chief Technology Officer to decide by November 20, 2026 whether to commit to 12 months of virtual machine capacity.</p>
  <div class="cf-executive-summary__figures"><section class="cf-document-page__figures" aria-label="Key figures">
  <p class="cf-document-page__figures-period">Third quarter of 2026, compared with earlier periods</p>
  <ul class="cf-document-page__figure-list" role="list">
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Total spend</p><p class="cf-stat-block__value">$1.28M</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase of </span>8.0 percent</span><span class="cf-stat-block__context">since Q2 2026</span></p></div></li>
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Under budget</p><p class="cf-stat-block__value">$34.6K</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>Of $1.32M</span><span class="cf-stat-block__context">approved</span></p></div></li>
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Open findings</p><p class="cf-stat-block__value">154</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase of </span>2</span><span class="cf-stat-block__context">since September</span></p></div></li>
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Critical findings</p><p class="cf-stat-block__value">3</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease of </span>2</span><span class="cf-stat-block__context">since September</span></p></div></li>
  </ul>
</section></div>
  <ul class="cf-executive-summary__points">
    <li class="cf-executive-summary__point">The Water utility grew fastest, up 32.5 percent to $189,400, because 2 billing systems moved to the platform (Section 3).</li>
    <li class="cf-executive-summary__point">Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day target (Section 4).</li>
    <li class="cf-executive-summary__point">Four actions close 2 Critical and 10 High findings by January 15, 2027 (Section 5).</li>
  </ul>
  <div class="cf-executive-summary__callout"><div class="cf-callout cf-warning-callout" role="note"><svg class="cf-callout__icon" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"></circle><path d="M12 7v6M12 16v1" stroke="currentColor" stroke-width="2"></path></svg><div class="cf-callout__content"><p class="cf-callout__title">The virtual machine discount ends on November 30, 2026</p><div class="cf-callout__body"><p>A decision by November 20, 2026 keeps the price. Section 6 states the options.</p></div></div></div></div>
  <p class="cf-executive-summary__meta">Prepared by the Records office platform team, October 30, 2026. Detail: Sections 1 to 6.</p>
</section></div>
  <div class="cf-document-page__footer"><div class="cf-running-header-and-footer__footer"><p class="cf-running-header-and-footer__start">Internal</p><p class="cf-running-header-and-footer__end"><span class="cf-page-number cf-page-number--tabular"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">3</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">26</span></span></p></div></div>
</section></div>`,
  },
  {
    name: 'Summary with a short decision',
    html: `<div class="cf-document-page__canvas"><section class="cf-document-page" aria-label="Page 3 of 26">
  <div class="cf-document-page__header"><div class="cf-running-header-and-footer__header"><p class="cf-running-header-and-footer__start">Quarterly platform report</p><p class="cf-running-header-and-footer__end">Executive summary</p></div></div>
  <div class="cf-document-page__body"><section class="cf-executive-summary" aria-labelledby="exec-summary-decision-3">
  <h1 class="cf-executive-summary__heading" id="exec-summary-decision-3">Executive summary</h1>
  <p class="cf-executive-summary__conclusion">Platform spend was $1,284,600 in the third quarter of 2026, which is 8.0 percent more than the second quarter and $34,600 under the approved budget. The platform team asks the Chief Technology Officer to decide by November 20, 2026 whether to commit to 12 months of virtual machine capacity.</p>
  <div class="cf-executive-summary__figures"><section class="cf-document-page__figures" aria-label="Key figures">
  <p class="cf-document-page__figures-period">Third quarter of 2026, compared with earlier periods</p>
  <ul class="cf-document-page__figure-list" role="list">
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Total spend</p><p class="cf-stat-block__value">$1.28M</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase of </span>8.0 percent</span><span class="cf-stat-block__context">since Q2 2026</span></p></div></li>
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Under budget</p><p class="cf-stat-block__value">$34.6K</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>Of $1.32M</span><span class="cf-stat-block__context">approved</span></p></div></li>
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Open findings</p><p class="cf-stat-block__value">154</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase of </span>2</span><span class="cf-stat-block__context">since September</span></p></div></li>
    <li class="cf-document-page__figure"><div class="cf-stat-block"><p class="cf-stat-block__label">Critical findings</p><p class="cf-stat-block__value">3</p><p class="cf-stat-block__footer"><span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease of </span>2</span><span class="cf-stat-block__context">since September</span></p></div></li>
  </ul>
</section></div>
  <ul class="cf-executive-summary__points">
    <li class="cf-executive-summary__point">The Water utility grew fastest, up 32.5 percent to $189,400, because 2 billing systems moved to the platform (Section 3).</li>
    <li class="cf-executive-summary__point">Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day target (Section 4).</li>
    <li class="cf-executive-summary__point">Four actions close 2 Critical and 10 High findings by January 15, 2027 (Section 5).</li>
  </ul>
  <div class="cf-executive-summary__decision"><section class="cf-decision-request" aria-labelledby="decision-question-short-3">
  <p class="cf-decision-request__eyebrow">Decision needed</p>
  <h2 class="cf-decision-request__question" id="decision-question-short-3">Do you approve a 12-month virtual machine commitment of $18,500 per month?</h2>
  <dl class="cf-decision-request__facts">
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Decision needed by</dt><dd class="cf-decision-request__value">November 20, 2026</dd></div>
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Decision maker</dt><dd class="cf-decision-request__value">Chief Technology Officer</dd></div>
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Requested by</dt><dd class="cf-decision-request__value">Records office platform team</dd></div>
  </dl>

  <p class="cf-decision-request__recommendation">The platform team recommends option A, because it saves about $61,000 and carries the lowest risk.</p>


</section></div>
  <p class="cf-executive-summary__meta">Prepared by the Records office platform team, October 30, 2026. Detail: Sections 1 to 6.</p>
</section></div>
  <div class="cf-document-page__footer"><div class="cf-running-header-and-footer__footer"><p class="cf-running-header-and-footer__start">Internal</p><p class="cf-running-header-and-footer__end"><span class="cf-page-number cf-page-number--tabular"><span class="cf-page-number__label">Page </span><span class="cf-page-number__current">3</span><span class="cf-page-number__separator"> of </span><span class="cf-page-number__total">26</span></span></p></div></div>
</section></div>`,
  },
];
