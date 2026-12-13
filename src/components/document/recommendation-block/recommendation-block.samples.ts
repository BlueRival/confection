import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "One recommendation",
    html: `<div class="cf-container"><article class="cf-recommendation-block cf-recommendation-block--single">
  <p class="cf-recommendation-block__eyebrow">Recommendation 1, do first</p>
  <p class="cf-recommendation-block__action">Remove public access from the object storage bucket parks-portal-exports.</p>
  <p class="cf-recommendation-block__reason">The bucket holds 2,300 files and any internet user can read them. The finding is 21 days old, which is 14 days past the 7-day target for Critical findings.</p>
  <dl class="cf-recommendation-block__facts">
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Owner</dt><dd class="cf-recommendation-block__value">Parks department application team</dd></div>
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Due</dt><dd class="cf-recommendation-block__value">November 6, 2026</dd></div>
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Effect</dt><dd class="cf-recommendation-block__value">Closes 1 of 3 Critical findings</dd></div>
  </dl>
  <p class="cf-recommendation-block__reference">Finding SEC-2026-1042, Section 4</p>
</article></div>`,
  },
  {
    name: "List of recommendations",
    html: `<div class="cf-container"><ol class="cf-recommendation-block__list"><li><article class="cf-recommendation-block cf-recommendation-block--list">
  <p class="cf-recommendation-block__eyebrow">Recommendation 2, do first</p>
  <p class="cf-recommendation-block__action">Restrict remote desktop access on the firewall rules of the project water-billing-prod to the office network ranges.</p>
  <p class="cf-recommendation-block__reason">Any internet address can open a remote desktop session to 3 virtual machines. The finding is 5 days old and the 7-day target ends on November 2, 2026.</p>
  <dl class="cf-recommendation-block__facts">
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Owner</dt><dd class="cf-recommendation-block__value">Water utility application team</dd></div>
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Due</dt><dd class="cf-recommendation-block__value">November 2, 2026</dd></div>
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Effect</dt><dd class="cf-recommendation-block__value">Closes 1 of 3 Critical findings</dd></div>
  </dl>
  <p class="cf-recommendation-block__reference">Finding SEC-2026-1088, Section 4</p>
</article></li><li><article class="cf-recommendation-block cf-recommendation-block--list">
  <p class="cf-recommendation-block__eyebrow">Recommendation 3, do next</p>
  <p class="cf-recommendation-block__action">Rotate the 6 service account keys older than 90 days in the project transit-trip-planner-prod.</p>
  <p class="cf-recommendation-block__reason">The oldest key is 214 days old. Keys older than 90 days cause 6 of the 14 High findings.</p>
  <dl class="cf-recommendation-block__facts">
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Owner</dt><dd class="cf-recommendation-block__value">Transit agency application team</dd></div>
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Due</dt><dd class="cf-recommendation-block__value">December 4, 2026</dd></div>
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Effect</dt><dd class="cf-recommendation-block__value">Closes 6 High findings</dd></div>
  </dl>
  <p class="cf-recommendation-block__reference">Finding SEC-2026-0931, Section 4</p>
</article></li><li><article class="cf-recommendation-block cf-recommendation-block--list">
  <p class="cf-recommendation-block__eyebrow">Recommendation 4, plan</p>
  <p class="cf-recommendation-block__action">Enable data access audit logs in the 12 projects that do not export them to the organization log sink.</p>
  <p class="cf-recommendation-block__reason">Without these logs the security operations team cannot reconstruct who read data in 12 of 212 projects.</p>
  <dl class="cf-recommendation-block__facts">
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Owner</dt><dd class="cf-recommendation-block__value">Records office platform team</dd></div>
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Due</dt><dd class="cf-recommendation-block__value">January 15, 2027</dd></div>
    <div class="cf-recommendation-block__fact"><dt class="cf-recommendation-block__label">Effect</dt><dd class="cf-recommendation-block__value">Closes 4 High findings</dd></div>
  </dl>
  <p class="cf-recommendation-block__reference">Finding SEC-2026-0987, Section 4</p>
</article></li></ol></div>`,
  },
  {
    name: "Recommendations in a table",
    html: `<div class="cf-container"><div class="cf-table__wrapper">
  <table class="cf-table cf-table--compact">
    <caption class="cf-table__caption">Recommendations, by priority</caption>
    <thead class="cf-table__head"><tr class="cf-table__row"><th scope="col" class="cf-table__header-cell cf-numeric-cell">Number</th><th scope="col" class="cf-table__header-cell">Action</th><th scope="col" class="cf-table__header-cell">Owner</th><th scope="col" class="cf-table__header-cell">Due</th></tr></thead>
    <tbody class="cf-table__body">
      <tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">1</th><td class="cf-table__cell">Remove public access from the object storage bucket parks-portal-exports</td><td class="cf-table__cell">Parks department application team</td><td class="cf-table__cell">November 6, 2026</td></tr>
      <tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">2</th><td class="cf-table__cell">Restrict remote desktop access on the firewall rules of the project water-billing-prod to the office network ranges</td><td class="cf-table__cell">Water utility application team</td><td class="cf-table__cell">November 2, 2026</td></tr>
      <tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">3</th><td class="cf-table__cell">Rotate the 6 service account keys older than 90 days in the project transit-trip-planner-prod</td><td class="cf-table__cell">Transit agency application team</td><td class="cf-table__cell">December 4, 2026</td></tr>
      <tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">4</th><td class="cf-table__cell">Enable data access audit logs in the 12 projects that do not export them to the organization log sink</td><td class="cf-table__cell">Records office platform team</td><td class="cf-table__cell">January 15, 2027</td></tr>
    </tbody>
    
  </table>
</div></div>`,
  },
];
