import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Section with text evidence",
    html: `<section class="bx-report-section bx-report-section--opening" aria-labelledby="rs-text">
  <p class="bx-report-section__eyebrow">Section 3</p>
  <h1 class="bx-report-section__heading" id="rs-text">Shared network costs follow each department's traffic</h1>
  <p class="bx-report-section__conclusion">The shared networking project cost $76,900 in the third quarter of 2026, and each department paid the share of traffic it sent.</p>
  <div class="bx-report-section__evidence"><p class="bx-paragraph">The office runs one networking project for all departments. It holds the VPN to on-premises networks and the peering for every department workload. Appendix B shows how the monthly cost is split.</p><ul class="bx-unordered-list"><li class="bx-unordered-list__item">The Parks department sent 41 percent of the traffic and paid $31,500.</li><li class="bx-unordered-list__item">The Transit agency sent 27 percent and paid $20,800.</li><li class="bx-unordered-list__item">The Library district and the Water utility sent 32 percent and paid $24,600.</li></ul></div>
  
  <div class="bx-report-section__next-step"><p class="bx-paragraph">No action is required.</p></div>
</section>`,
  },
  {
    name: "Section with a table and key figures",
    html: `<section class="bx-report-section bx-report-section--opening" aria-labelledby="rs-data">
  <p class="bx-report-section__eyebrow">Section 2</p>
  <h1 class="bx-report-section__heading" id="rs-data">Cloud spend rose 8.0 percent in the third quarter of 2026</h1>
  <p class="bx-report-section__conclusion">Platform spend was $1,284,600, which is $34,600 under the approved budget of $1,319,200.</p>
  <div class="bx-report-section__evidence"><section class="bx-document-page__figures" aria-label="Key figures">
  <p class="bx-document-page__figures-period">Third quarter of 2026, compared with the second quarter</p>
  <ul class="bx-document-page__figure-list" role="list">
    <li class="bx-document-page__figure"><div class="bx-stat-block"><p class="bx-stat-block__label">Total spend</p><p class="bx-stat-block__value">$1.28M</p><p class="bx-stat-block__footer"><span class="bx-stat-block__delta bx-stat-block__delta--increase"><span class="bx-visually-hidden-text">Increase of </span>8.0 percent</span><span class="bx-stat-block__context">since Q2 2026</span></p></div></li>
    <li class="bx-document-page__figure"><div class="bx-stat-block"><p class="bx-stat-block__label">Under budget</p><p class="bx-stat-block__value">$34.6K</p><p class="bx-stat-block__footer"><span class="bx-stat-block__delta bx-stat-block__delta--none"><span class="bx-visually-hidden-text"></span>Of $1.32M</span><span class="bx-stat-block__context">approved</span></p></div></li>
    <li class="bx-document-page__figure"><div class="bx-stat-block"><p class="bx-stat-block__label">Projects</p><p class="bx-stat-block__value">212</p><p class="bx-stat-block__footer"><span class="bx-stat-block__delta bx-stat-block__delta--increase"><span class="bx-visually-hidden-text">Increase of </span>19</span><span class="bx-stat-block__context">since Q2 2026</span></p></div></li>
  </ul>
</section><div class="bx-table__wrapper">
  <table class="bx-table bx-table--compact">
    <caption class="bx-table__caption">Spend by department, third quarter of 2026</caption>
    <thead class="bx-table__head"><tr class="bx-table__row"><th scope="col" class="bx-table__header-cell">Department</th><th scope="col" class="bx-table__header-cell bx-numeric-cell">Q3 2026 (USD)</th><th scope="col" class="bx-table__header-cell bx-numeric-cell">Change</th></tr></thead>
    <tbody class="bx-table__body">
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">Parks department</th><td class="bx-table__cell bx-numeric-cell">412,300</td><td class="bx-table__cell bx-numeric-cell">up 6.1 percent</td></tr>
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">Transit agency</th><td class="bx-table__cell bx-numeric-cell">318,900</td><td class="bx-table__cell bx-numeric-cell">up 5.9 percent</td></tr>
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">Library district</th><td class="bx-table__cell bx-numeric-cell">287,100</td><td class="bx-table__cell bx-numeric-cell">up 9.4 percent</td></tr>
    </tbody>
    
  </table>
</div></div>
  <p class="bx-report-section__source">Source: Billing export, dataset billing_export, read 2026-10-02.</p>
  <div class="bx-report-section__next-step"><p class="bx-paragraph">No action is required.</p></div>
</section>`,
  },
  {
    name: "Section with a chart",
    html: `<section class="bx-report-section bx-report-section--opening" aria-labelledby="rs-chart">
  <p class="bx-report-section__eyebrow">Section 2</p>
  <h1 class="bx-report-section__heading" id="rs-chart">Monthly spend rose each month of the third quarter</h1>
  <p class="bx-report-section__conclusion">Monthly platform spend rose 8.0 percent from $412,800 in July to $445,700 in September 2026.</p>
  <div class="bx-report-section__evidence"><figure class="bx-figure-and-caption"><div class="bx-figure-and-caption__media"><svg viewBox="0 0 600 200" role="img" aria-label="Monthly platform spend rose from $412,800 in July 2026 to $445,700 in September 2026. The table below lists the values."><line x1="56" x2="584" y1="160" y2="160" style="stroke: var(--bx-color-border-subtle)"></line><line x1="56" x2="584" y1="100" y2="100" style="stroke: var(--bx-color-border-subtle)"></line><line x1="56" x2="584" y1="40" y2="40" style="stroke: var(--bx-color-border-subtle)"></line><rect x="96" y="36.16000000000001" width="104" height="123.83999999999999" rx="3" style="fill: var(--bx-color-dataviz-categorical-1)"></rect><text x="148" y="28.16000000000001" text-anchor="middle" font-size="13" font-weight="600" style="fill: var(--bx-color-text-primary)">412,800</text><text x="148" y="182" text-anchor="middle" font-size="12" style="fill: var(--bx-color-text-secondary)">July</text><rect x="264" y="32.170000000000016" width="104" height="127.82999999999998" rx="3" style="fill: var(--bx-color-dataviz-categorical-1)"></rect><text x="316" y="24.170000000000016" text-anchor="middle" font-size="13" font-weight="600" style="fill: var(--bx-color-text-primary)">426,100</text><text x="316" y="182" text-anchor="middle" font-size="12" style="fill: var(--bx-color-text-secondary)">August</text><rect x="432" y="26.29000000000002" width="104" height="133.70999999999998" rx="3" style="fill: var(--bx-color-dataviz-categorical-1)"></rect><text x="484" y="18.29000000000002" text-anchor="middle" font-size="13" font-weight="600" style="fill: var(--bx-color-text-primary)">445,700</text><text x="484" y="182" text-anchor="middle" font-size="12" style="fill: var(--bx-color-text-secondary)">September</text></svg></div><figcaption class="bx-figure-and-caption__caption bx-caption-text"><strong class="bx-figure-and-caption__label">Figure 1.</strong> Monthly platform spend in dollars, July to September 2026.</figcaption></figure><div class="bx-table__wrapper">
  <table class="bx-table bx-table--compact">
    <caption class="bx-table__caption">Spend by month, third quarter of 2026</caption>
    <thead class="bx-table__head"><tr class="bx-table__row"><th scope="col" class="bx-table__header-cell">Month</th><th scope="col" class="bx-table__header-cell bx-numeric-cell">Spend (USD)</th></tr></thead>
    <tbody class="bx-table__body">
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">July 2026</th><td class="bx-table__cell bx-numeric-cell">412,800</td></tr>
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">August 2026</th><td class="bx-table__cell bx-numeric-cell">426,100</td></tr>
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">September 2026</th><td class="bx-table__cell bx-numeric-cell">445,700</td></tr>
    </tbody>
    <tfoot class="bx-table__foot"><tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">Total, third quarter</th><td class="bx-table__cell bx-numeric-cell">1,284,600</td></tr></tfoot>
  </table>
</div></div>
  <p class="bx-report-section__source">Source: Billing export, dataset billing_export, read 2026-10-02.</p>
  
</section>`,
  },
];
