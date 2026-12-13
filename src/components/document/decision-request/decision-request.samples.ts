import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Full decision request",
    html: `<div class="cf-container"><section class="cf-decision-request" aria-labelledby="decision-question-full">
  <p class="cf-decision-request__eyebrow">Decision needed</p>
  <h2 class="cf-decision-request__question" id="decision-question-full">Do you approve a 12-month virtual machine commitment of $18,500 per month?</h2>
  <dl class="cf-decision-request__facts">
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Decision needed by</dt><dd class="cf-decision-request__value">November 20, 2026</dd></div>
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Decision maker</dt><dd class="cf-decision-request__value">Chief Technology Officer</dd></div>
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Requested by</dt><dd class="cf-decision-request__value">Records office platform team</dd></div>
  </dl>
  <p class="cf-decision-request__context">The current discount price ends on November 30, 2026. The 41 workloads in scope cost $70,750 at on-demand prices in the third quarter.</p>
  <div class="cf-decision-request__options"><div class="cf-table__wrapper">
  <table class="cf-table cf-table--compact">
    <caption class="cf-table__caption">Options for the virtual machine commitment</caption>
    <thead class="cf-table__head"><tr class="cf-table__row"><th scope="col" class="cf-table__header-cell">Option</th><th scope="col" class="cf-table__header-cell">What happens</th><th scope="col" class="cf-table__header-cell">Cost</th><th scope="col" class="cf-table__header-cell">Risk</th></tr></thead>
    <tbody class="cf-table__body">
      <tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Recommended: A. Commit for 12 months</th><td class="cf-table__cell">The office buys 12 months of capacity at $18,500 per month</td><td class="cf-table__cell">$222,000 over 12 months, saves about $61,000</td><td class="cf-table__cell">Low. The 41 workloads have run for more than 12 months</td></tr>
      <tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">B. Commit for 36 months</th><td class="cf-table__cell">The office buys 36 months at $15,000 per month</td><td class="cf-table__cell">$540,000 over 36 months, saves about $309,000</td><td class="cf-table__cell">Medium. 6 workloads move in 2027</td></tr>
      <tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">C. Do nothing</th><td class="cf-table__cell">The office pays on-demand prices</td><td class="cf-table__cell">$0 committed</td><td class="cf-table__cell">Low. Costs stay about $61,000 higher per year</td></tr>
    </tbody>
    
  </table>
</div></div>
  <p class="cf-decision-request__recommendation">The platform team recommends option A, because it saves about $61,000 and carries the lowest risk.</p>
  <p class="cf-decision-request__no-decision">If no decision is made by November 20, 2026, the office pays on-demand prices.</p>

</section></div>`,
  },
  {
    name: "Short decision request",
    html: `<div class="cf-container"><section class="cf-decision-request" aria-labelledby="decision-question-short">
  <p class="cf-decision-request__eyebrow">Decision needed</p>
  <h2 class="cf-decision-request__question" id="decision-question-short">Do you approve a 12-month virtual machine commitment of $18,500 per month?</h2>
  <dl class="cf-decision-request__facts">
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Decision needed by</dt><dd class="cf-decision-request__value">November 20, 2026</dd></div>
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Decision maker</dt><dd class="cf-decision-request__value">Chief Technology Officer</dd></div>
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Requested by</dt><dd class="cf-decision-request__value">Records office platform team</dd></div>
  </dl>

  <p class="cf-decision-request__recommendation">The platform team recommends option A, because it saves about $61,000 and carries the lowest risk.</p>


</section></div>`,
  },
  {
    name: "Decision request with approval line",
    html: `<div class="cf-container"><section class="cf-decision-request" aria-labelledby="decision-question-approval">
  <p class="cf-decision-request__eyebrow">Decision needed</p>
  <h2 class="cf-decision-request__question" id="decision-question-approval">Do you approve a 12-month virtual machine commitment of $18,500 per month?</h2>
  <dl class="cf-decision-request__facts">
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Decision needed by</dt><dd class="cf-decision-request__value">November 20, 2026</dd></div>
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Decision maker</dt><dd class="cf-decision-request__value">Chief Technology Officer</dd></div>
    <div class="cf-decision-request__fact"><dt class="cf-decision-request__label">Requested by</dt><dd class="cf-decision-request__value">Records office platform team</dd></div>
  </dl>
  <p class="cf-decision-request__context">The current discount price ends on November 30, 2026. The 41 workloads in scope cost $70,750 at on-demand prices in the third quarter.</p>
  <div class="cf-decision-request__options"><div class="cf-table__wrapper">
  <table class="cf-table cf-table--compact">
    <caption class="cf-table__caption">Options for the virtual machine commitment</caption>
    <thead class="cf-table__head"><tr class="cf-table__row"><th scope="col" class="cf-table__header-cell">Option</th><th scope="col" class="cf-table__header-cell">What happens</th><th scope="col" class="cf-table__header-cell">Cost</th><th scope="col" class="cf-table__header-cell">Risk</th></tr></thead>
    <tbody class="cf-table__body">
      <tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">Recommended: A. Commit for 12 months</th><td class="cf-table__cell">The office buys 12 months of capacity at $18,500 per month</td><td class="cf-table__cell">$222,000 over 12 months, saves about $61,000</td><td class="cf-table__cell">Low. The 41 workloads have run for more than 12 months</td></tr>
      <tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">B. Commit for 36 months</th><td class="cf-table__cell">The office buys 36 months at $15,000 per month</td><td class="cf-table__cell">$540,000 over 36 months, saves about $309,000</td><td class="cf-table__cell">Medium. 6 workloads move in 2027</td></tr>
      <tr class="cf-table__row"><th scope="row" class="cf-table__cell cf-table__cell--row-header">C. Do nothing</th><td class="cf-table__cell">The office pays on-demand prices</td><td class="cf-table__cell">$0 committed</td><td class="cf-table__cell">Low. Costs stay about $61,000 higher per year</td></tr>
    </tbody>
    
  </table>
</div></div>
  <p class="cf-decision-request__recommendation">The platform team recommends option A, because it saves about $61,000 and carries the lowest risk.</p>
  <p class="cf-decision-request__no-decision">If no decision is made by November 20, 2026, the office pays on-demand prices.</p>
  <div class="cf-decision-request__approval"><div class="cf-decision-request__approval-field"><div class="cf-decision-request__approval-line"></div><p class="cf-decision-request__approval-label">Decision (Approve / Decline)</p></div><div class="cf-decision-request__approval-field"><div class="cf-decision-request__approval-line"></div><p class="cf-decision-request__approval-label">Name</p></div><div class="cf-decision-request__approval-field"><div class="cf-decision-request__approval-line"></div><p class="cf-decision-request__approval-label">Title</p></div><div class="cf-decision-request__approval-field"><div class="cf-decision-request__approval-line"></div><p class="cf-decision-request__approval-label">Date</p></div></div>
</section></div>`,
  },
];
