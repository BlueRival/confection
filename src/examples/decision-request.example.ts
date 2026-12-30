import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Decision request',
  group: 'Documents',
  description:
    'One decision that a named person makes by a date: the question, the facts, the options in a `table`, and the recommendation. It is a `card` with an `eyebrow-label`, a `heading` and a `key-value-list`.',
  samples: [
    {
      name: 'Full decision request',
      html: `<cf-card>
  <section class="cf-stack" aria-labelledby="decision-question-full">
    <p class="cf-eyebrow-label">Decision needed</p>
    <h2 class="cf-heading cf-heading--headline-md" id="decision-question-full">
      Do you approve a 12-month virtual machine commitment of $18,500 per month?
    </h2>
    <cf-key-value-list>
      <cf-key-value-list-row label="Decision needed by">November 20, 2026</cf-key-value-list-row>
      <cf-key-value-list-row label="Decision maker">Chief Technology Officer</cf-key-value-list-row>
      <cf-key-value-list-row label="Requested by">Records office platform team</cf-key-value-list-row>
    </cf-key-value-list>
    <p class="cf-paragraph">
      The current discount price ends on November 30, 2026. The 41 workloads in
      scope cost $70,750 at on-demand prices in the third quarter.
    </p>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Options for the virtual machine commitment
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Option</th>
            <th scope="col" class="cf-table__header-cell">What happens</th>
            <th scope="col" class="cf-table__header-cell">Cost</th>
            <th scope="col" class="cf-table__header-cell">Risk</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Recommended: A. Commit for 12 months
            </th>
            <td class="cf-table__cell">
              The office buys 12 months of capacity at $18,500 per month
            </td>
            <td class="cf-table__cell">
              $222,000 over 12 months, saves about $61,000
            </td>
            <td class="cf-table__cell">
              Low. The 41 workloads have run for more than 12 months
            </td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              B. Commit for 36 months
            </th>
            <td class="cf-table__cell">
              The office buys 36 months at $15,000 per month
            </td>
            <td class="cf-table__cell">
              $540,000 over 36 months, saves about $309,000
            </td>
            <td class="cf-table__cell">Medium. 6 workloads move in 2027</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              C. Do nothing
            </th>
            <td class="cf-table__cell">The office pays on-demand prices</td>
            <td class="cf-table__cell">$0 committed</td>
            <td class="cf-table__cell">
              Low. Costs stay about $61,000 higher per year
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="cf-paragraph">
      The platform team recommends option A, because it saves about $61,000 and
      carries the lowest risk.
    </p>
    <p class="cf-paragraph">
      If no decision is made by November 20, 2026, the office pays on-demand
      prices.
    </p>
  </section>
</cf-card>`,
    },
    {
      name: 'Decision request with approval line',
      html: `<cf-card>
  <section class="cf-stack" aria-labelledby="decision-question-approval">
    <p class="cf-eyebrow-label">Decision needed</p>
    <h2
      class="cf-heading cf-heading--headline-md"
      id="decision-question-approval"
    >
      Do you approve a 12-month virtual machine commitment of $18,500 per month?
    </h2>
    <cf-key-value-list>
      <cf-key-value-list-row label="Decision needed by">November 20, 2026</cf-key-value-list-row>
      <cf-key-value-list-row label="Decision maker">Chief Technology Officer</cf-key-value-list-row>
      <cf-key-value-list-row label="Requested by">Records office platform team</cf-key-value-list-row>
    </cf-key-value-list>
    <p class="cf-paragraph">
      The current discount price ends on November 30, 2026. The 41 workloads in
      scope cost $70,750 at on-demand prices in the third quarter.
    </p>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Options for the virtual machine commitment
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Option</th>
            <th scope="col" class="cf-table__header-cell">What happens</th>
            <th scope="col" class="cf-table__header-cell">Cost</th>
            <th scope="col" class="cf-table__header-cell">Risk</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Recommended: A. Commit for 12 months
            </th>
            <td class="cf-table__cell">
              The office buys 12 months of capacity at $18,500 per month
            </td>
            <td class="cf-table__cell">
              $222,000 over 12 months, saves about $61,000
            </td>
            <td class="cf-table__cell">
              Low. The 41 workloads have run for more than 12 months
            </td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              B. Commit for 36 months
            </th>
            <td class="cf-table__cell">
              The office buys 36 months at $15,000 per month
            </td>
            <td class="cf-table__cell">
              $540,000 over 36 months, saves about $309,000
            </td>
            <td class="cf-table__cell">Medium. 6 workloads move in 2027</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              C. Do nothing
            </th>
            <td class="cf-table__cell">The office pays on-demand prices</td>
            <td class="cf-table__cell">$0 committed</td>
            <td class="cf-table__cell">
              Low. Costs stay about $61,000 higher per year
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="cf-paragraph">
      The platform team recommends option A, because it saves about $61,000 and
      carries the lowest risk.
    </p>
    <p class="cf-paragraph">
      If no decision is made by November 20, 2026, the office pays on-demand
      prices.
    </p>
    <div class="cf-grid cf-grid--cols-4">
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Decision (Approve / Decline)</p>
      </div>
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Name</p>
      </div>
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Title</p>
      </div>
      <div class="cf-stack cf-stack--tight">
        <hr class="cf-divider cf-divider--strong" />
        <p class="cf-caption-text">Date</p>
      </div>
    </div>
  </section>
</cf-card>`,
    },
  ],
};
