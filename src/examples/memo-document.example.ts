import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Memo document',
  group: 'Documents',
  description:
    'An internal memo with To, From, Date and Subject. It is a `document-page` with a `key-value-list` for the first lines, a `divider`, and a `heading` for each section.',
  samples: [
    {
      name: 'Memo that asks readers to act',
      html: `<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 1 of 2">
    <div class="cf-document-page__body">
      <div class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <p class="cf-caption-text">Internal</p>
      </div>
      <p class="cf-eyebrow-label">Memorandum</p>
      <cf-key-value-list>
        <cf-key-value-list-row label="To">Department IT directors</cf-key-value-list-row>
        <cf-key-value-list-row label="From">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Date">November 2, 2026</cf-key-value-list-row>
        <cf-key-value-list-row label="Subject">
          <h1 class="cf-heading cf-heading--headline-sm">
            Project portal opens November 16, 2026
          </h1>
        </cf-key-value-list-row>
      </cf-key-value-list>
      <hr class="cf-divider" />
      <p class="cf-lead-paragraph">
        The project portal opens to all departments on November 16, 2026.
        Departments request projects, track approvals, and see monthly cost
        there. Each department names 2 portal administrators by November 13,
        2026.
      </p>
      <div class="cf-callout cf-callout--brand" role="note">
        <svg
          class="cf-callout__icon"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          aria-hidden="true"
        >
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          ></circle>
          <path d="M12 7v6M12 16v1" stroke="currentColor" stroke-width="2"></path>
        </svg>
        <div class="cf-callout__content">
          <p class="cf-callout__title">
            Name 2 portal administrators by November 13, 2026
          </p>
          <div class="cf-callout__body">
            <p>Send the 2 names to the Records office mailbox.</p>
          </div>
        </div>
      </div>
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">What changes</h2>
        <p class="cf-paragraph">
          Starting November 16, 2026, departments request projects in the portal
          instead of by email. The portal shows the status of each request and
          the monthly cost of each project.
        </p>
        <p class="cf-paragraph">
          The platform team approves a request in 2 business days on average.
        </p>
      </section>
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">What you need to do</h2>
        <ol class="cf-ordered-list">
          <li>
            Name 2 portal administrators for your department by November 13,
            2026.
          </li>
          <li>
            Sign in to the portal and select <strong>Department
            settings</strong>.
          </li>
          <li>
            Select <strong>Add administrator</strong> to confirm each name.
          </li>
        </ol>
      </section>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">1</span><span> of
            </span><span class="cf-page-number__total">2</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>
<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 2 of 2">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Project portal opens November 16, 2026
        </p>
        <p class="cf-running-header-and-footer__end">November 2, 2026</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">Support</h2>
        <p class="cf-paragraph">
          Write to the Records office mailbox, weekdays 8:00 to 17:00 UTC. The
          platform team holds an open session for department IT directors on
          November 9, 2026 at 10:00 UTC.
        </p>
      </section>
      <p class="cf-caption-text">
        Attachment: Portal administrator checklist<br />cc: Department chief
        information security officers
      </p>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">2</span><span> of
            </span><span class="cf-page-number__total">2</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`,
    },
    {
      name: 'Memo that asks for a decision',
      html: `<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 1 of 2">
    <div class="cf-document-page__body">
      <div class="cf-cluster cf-cluster--between">
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          role="img"
          aria-label="Logo"
        >
          <rect
            width="48"
            height="48"
            rx="10"
            style="fill: var(--cf-color-dataviz-categorical-1)"
          ></rect>
          <circle
            cx="24"
            cy="24"
            r="11"
            style="fill: none; stroke: var(--cf-color-text-on-brand); stroke-width: 5"
          ></circle>
          <circle
            cx="24"
            cy="24"
            r="3"
            style="fill: var(--cf-color-text-on-brand)"
          ></circle>
        </svg>
        <p class="cf-caption-text">Internal</p>
      </div>
      <p class="cf-eyebrow-label">Memorandum</p>
      <cf-key-value-list>
        <cf-key-value-list-row label="To">Chief Technology Officer</cf-key-value-list-row>
        <cf-key-value-list-row label="From">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Date">November 2, 2026</cf-key-value-list-row>
        <cf-key-value-list-row label="Subject">
          <h1 class="cf-heading cf-heading--headline-sm">
            Decision needed on virtual machine commitment
          </h1>
        </cf-key-value-list-row>
      </cf-key-value-list>
      <hr class="cf-divider" />
      <p class="cf-lead-paragraph">
        The platform team asks for a decision by November 20, 2026 on a 12-month
        commitment that saves about $61,000.
      </p>
      <section class="cf-stack">
        <h2 class="cf-heading cf-heading--title-md">Background</h2>
        <p class="cf-paragraph">
          The discount price for the 41 virtual machine workloads ends on
          November 30, 2026. From December 1, 2026 the office pays on-demand
          prices unless it commits to a term.
        </p>
        <p class="cf-paragraph">
          The platform team compared 3 options. The decision request on page 2
          gives the cost and the risk of each.
        </p>
      </section>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">1</span><span> of
            </span><span class="cf-page-number__total">2</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>
<div class="cf-document-page__canvas">
  <section class="cf-document-page" aria-label="Memo, page 2 of 2">
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          Decision needed on virtual machine commitment
        </p>
        <p class="cf-running-header-and-footer__end">November 2, 2026</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <cf-card>
        <section class="cf-stack" aria-labelledby="decision-question-full">
          <p class="cf-eyebrow-label">Decision needed</p>
          <h2
            class="cf-heading cf-heading--headline-md"
            id="decision-question-full"
          >
            Do you approve a 12-month virtual machine commitment of $18,500 per
            month?
          </h2>
          <cf-key-value-list>
            <cf-key-value-list-row label="Decision needed by">November 20, 2026</cf-key-value-list-row>
            <cf-key-value-list-row label="Decision maker">Chief Technology Officer</cf-key-value-list-row>
            <cf-key-value-list-row label="Requested by">Records office platform team</cf-key-value-list-row>
          </cf-key-value-list>
          <p class="cf-paragraph">
            The current discount price ends on November 30, 2026. The 41
            workloads in scope cost $70,750 at on-demand prices in the third
            quarter.
          </p>
          <div class="cf-table__wrapper">
            <table class="cf-table cf-table--compact">
              <caption class="cf-table__caption">
                Options for the virtual machine commitment
              </caption>
              <thead class="cf-table__head">
                <tr class="cf-table__row">
                  <th scope="col" class="cf-table__header-cell">Option</th>
                  <th scope="col" class="cf-table__header-cell">
                    What happens
                  </th>
                  <th scope="col" class="cf-table__header-cell">Cost</th>
                  <th scope="col" class="cf-table__header-cell">Risk</th>
                </tr>
              </thead>
              <tbody class="cf-table__body">
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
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
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    B. Commit for 36 months
                  </th>
                  <td class="cf-table__cell">
                    The office buys 36 months at $15,000 per month
                  </td>
                  <td class="cf-table__cell">
                    $540,000 over 36 months, saves about $309,000
                  </td>
                  <td class="cf-table__cell">
                    Medium. 6 workloads move in 2027
                  </td>
                </tr>
                <tr class="cf-table__row">
                  <th
                    scope="row"
                    class="cf-table__cell cf-table__cell--row-header"
                  >
                    C. Do nothing
                  </th>
                  <td class="cf-table__cell">
                    The office pays on-demand prices
                  </td>
                  <td class="cf-table__cell">$0 committed</td>
                  <td class="cf-table__cell">
                    Low. Costs stay about $61,000 higher per year
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="cf-paragraph">
            The platform team recommends option A, because it saves about
            $61,000 and carries the lowest risk.
          </p>
          <p class="cf-paragraph">
            If no decision is made by November 20, 2026, the office pays
            on-demand prices.
          </p>
        </section>
      </cf-card>
      <p class="cf-caption-text">
        Attachment: Cost comparison of the 3 options<br />cc: Chief Financial
        Officer
      </p>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular">
            <span>Page
            </span><span class="cf-page-number__current">2</span><span> of
            </span><span class="cf-page-number__total">2</span>
          </span>
        </p>
      </div>
    </div>
  </section>
</div>`,
    },
  ],
};
