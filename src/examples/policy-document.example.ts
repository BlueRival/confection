import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Policy document',
  group: 'Documents',
  description:
    'A policy with an owner, a review date and numbered clauses. It is a `document-page` with an inline `key-value-list` between two `divider` lines for the facts, and an `ordered-list` whose levels number the clauses.',
  samples: [
    {
      name: 'First page of a policy',
      html: `<div class="cf-document-page__canvas">
  <section
    class="cf-document-page"
    aria-label="Project naming standard, page 1 of 3"
  >
    <div class="cf-document-page__body">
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
      <header class="cf-stack">
        <p class="cf-eyebrow-label">Records office</p>
        <h1 class="cf-heading cf-heading--headline-lg">
          Project naming standard
        </h1>
      </header>
      <hr class="cf-divider" />
      <cf-key-value-list variant="inline">
        <cf-key-value-list-row label="Document ID">PLAT-STD-009</cf-key-value-list-row>
        <cf-key-value-list-row label="Version">1.0</cf-key-value-list-row>
        <cf-key-value-list-row label="Effective date">November 16, 2026</cf-key-value-list-row>
        <cf-key-value-list-row label="Owner">Records office platform team lead</cf-key-value-list-row>
        <cf-key-value-list-row label="Approved by">Chief Technology Officer</cf-key-value-list-row>
        <cf-key-value-list-row label="Next review">November 16, 2027</cf-key-value-list-row>
      </cf-key-value-list>
      <hr class="cf-divider" />
      <ol class="cf-ordered-list cf-ordered-list--spaced" start="1">
        <li>
          <h2 class="cf-heading cf-heading--title-md">Purpose</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              This standard sets how every project is named, so that the
              department, the workload, and the environment are readable from
              the project ID.
            </li>
          </ol>
        </li>
        <li>
          <h2 class="cf-heading cf-heading--title-md">Scope</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              This standard covers every project created on or after November
              16, 2026.
            </li>
            <li>
              This standard does not cover projects in the legacy organization.
            </li>
            <li>
              In this standard:
              <ol class="cf-ordered-list cf-ordered-list--nested">
                <li><strong>Must</strong> means the rule is required.</li>
                <li>
                  <strong>Should</strong> means the rule is expected, and a team
                  that does not follow it records the reason.
                </li>
                <li><strong>May</strong> means the choice is the team's.</li>
              </ol>
            </li>
          </ol>
        </li>
      </ol>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          Page 1 of 3
        </p>
      </div>
    </div>
  </section>
</div>`,
    },
    {
      name: 'Second page of a policy',
      html: `<div class="cf-document-page__canvas">
  <section
    class="cf-document-page"
    aria-label="Project naming standard, page 2 of 3"
  >
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">
          PLAT-STD-009 Project naming standard
        </p>
        <p class="cf-running-header-and-footer__end">Version 1.0</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <ol class="cf-ordered-list cf-ordered-list--spaced" start="3">
        <li>
          <h2 class="cf-heading cf-heading--title-md">Definitions</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              <strong>Project ID</strong> is the unique name of a project, such
              as parks-portal-prod.
            </li>
            <li>
              <strong>Department code</strong> is the lowercase abbreviation of
              a department: parks, library, transit, or water.
            </li>
            <li>
              <strong>Workload name</strong> is the name of the service that the
              project runs, such as portal.
            </li>
            <li>
              <strong>Environment</strong> is the stage of the workload: dev,
              test, stage, or prod.
            </li>
          </ol>
        </li>
        <li>
          <h2 class="cf-heading cf-heading--title-md">Requirements</h2>
          <ol class="cf-ordered-list cf-ordered-list--nested">
            <li>
              Every project ID must have the form
              department-workload-environment.
            </li>
            <li>The department code must be the code defined in clause 3b.</li>
            <li>
              The workload name must use lowercase letters, digits, and hyphens,
              and must have at most 20 characters.
            </li>
            <li>The environment must be dev, test, stage, or prod.</li>
            <li>The project display name must equal the project ID.</li>
          </ol>
        </li>
      </ol>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Internal</p>
        <p class="cf-running-header-and-footer__end">
          Page 2 of 3
        </p>
      </div>
    </div>
  </section>
</div>`,
    },
  ],
};
