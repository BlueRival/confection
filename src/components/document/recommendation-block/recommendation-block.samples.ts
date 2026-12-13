import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "One recommendation",
    html: `<div class="bx-container"><article class="bx-recommendation-block bx-recommendation-block--single">
  <p class="bx-recommendation-block__eyebrow">Recommendation 1, do first</p>
  <p class="bx-recommendation-block__action">Remove public access from the object storage bucket parks-portal-exports.</p>
  <p class="bx-recommendation-block__reason">The bucket holds 2,300 files and any internet user can read them. The finding is 21 days old, which is 14 days past the 7-day target for Critical findings.</p>
  <dl class="bx-recommendation-block__facts">
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Owner</dt><dd class="bx-recommendation-block__value">Parks department application team</dd></div>
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Due</dt><dd class="bx-recommendation-block__value">November 6, 2026</dd></div>
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Effect</dt><dd class="bx-recommendation-block__value">Closes 1 of 3 Critical findings</dd></div>
  </dl>
  <p class="bx-recommendation-block__reference">Finding SEC-2026-1042, Section 4</p>
</article></div>`,
  },
  {
    name: "List of recommendations",
    html: `<div class="bx-container"><ol class="bx-recommendation-block__list"><li><article class="bx-recommendation-block bx-recommendation-block--list">
  <p class="bx-recommendation-block__eyebrow">Recommendation 2, do first</p>
  <p class="bx-recommendation-block__action">Restrict remote desktop access on the firewall rules of the project water-billing-prod to the office network ranges.</p>
  <p class="bx-recommendation-block__reason">Any internet address can open a remote desktop session to 3 virtual machines. The finding is 5 days old and the 7-day target ends on November 2, 2026.</p>
  <dl class="bx-recommendation-block__facts">
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Owner</dt><dd class="bx-recommendation-block__value">Water utility application team</dd></div>
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Due</dt><dd class="bx-recommendation-block__value">November 2, 2026</dd></div>
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Effect</dt><dd class="bx-recommendation-block__value">Closes 1 of 3 Critical findings</dd></div>
  </dl>
  <p class="bx-recommendation-block__reference">Finding SEC-2026-1088, Section 4</p>
</article></li><li><article class="bx-recommendation-block bx-recommendation-block--list">
  <p class="bx-recommendation-block__eyebrow">Recommendation 3, do next</p>
  <p class="bx-recommendation-block__action">Rotate the 6 service account keys older than 90 days in the project transit-trip-planner-prod.</p>
  <p class="bx-recommendation-block__reason">The oldest key is 214 days old. Keys older than 90 days cause 6 of the 14 High findings.</p>
  <dl class="bx-recommendation-block__facts">
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Owner</dt><dd class="bx-recommendation-block__value">Transit agency application team</dd></div>
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Due</dt><dd class="bx-recommendation-block__value">December 4, 2026</dd></div>
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Effect</dt><dd class="bx-recommendation-block__value">Closes 6 High findings</dd></div>
  </dl>
  <p class="bx-recommendation-block__reference">Finding SEC-2026-0931, Section 4</p>
</article></li><li><article class="bx-recommendation-block bx-recommendation-block--list">
  <p class="bx-recommendation-block__eyebrow">Recommendation 4, plan</p>
  <p class="bx-recommendation-block__action">Enable data access audit logs in the 12 projects that do not export them to the organization log sink.</p>
  <p class="bx-recommendation-block__reason">Without these logs the security operations team cannot reconstruct who read data in 12 of 212 projects.</p>
  <dl class="bx-recommendation-block__facts">
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Owner</dt><dd class="bx-recommendation-block__value">Records office platform team</dd></div>
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Due</dt><dd class="bx-recommendation-block__value">January 15, 2027</dd></div>
    <div class="bx-recommendation-block__fact"><dt class="bx-recommendation-block__label">Effect</dt><dd class="bx-recommendation-block__value">Closes 4 High findings</dd></div>
  </dl>
  <p class="bx-recommendation-block__reference">Finding SEC-2026-0987, Section 4</p>
</article></li></ol></div>`,
  },
  {
    name: "Recommendations in a table",
    html: `<div class="bx-container"><div class="bx-table__wrapper">
  <table class="bx-table bx-table--compact">
    <caption class="bx-table__caption">Recommendations, by priority</caption>
    <thead class="bx-table__head"><tr class="bx-table__row"><th scope="col" class="bx-table__header-cell bx-numeric-cell">Number</th><th scope="col" class="bx-table__header-cell">Action</th><th scope="col" class="bx-table__header-cell">Owner</th><th scope="col" class="bx-table__header-cell">Due</th></tr></thead>
    <tbody class="bx-table__body">
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">1</th><td class="bx-table__cell">Remove public access from the object storage bucket parks-portal-exports</td><td class="bx-table__cell">Parks department application team</td><td class="bx-table__cell">November 6, 2026</td></tr>
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">2</th><td class="bx-table__cell">Restrict remote desktop access on the firewall rules of the project water-billing-prod to the office network ranges</td><td class="bx-table__cell">Water utility application team</td><td class="bx-table__cell">November 2, 2026</td></tr>
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">3</th><td class="bx-table__cell">Rotate the 6 service account keys older than 90 days in the project transit-trip-planner-prod</td><td class="bx-table__cell">Transit agency application team</td><td class="bx-table__cell">December 4, 2026</td></tr>
      <tr class="bx-table__row"><th scope="row" class="bx-table__cell bx-table__cell--row-header">4</th><td class="bx-table__cell">Enable data access audit logs in the 12 projects that do not export them to the organization log sink</td><td class="bx-table__cell">Records office platform team</td><td class="bx-table__cell">January 15, 2027</td></tr>
    </tbody>
    
  </table>
</div></div>`,
  },
];
