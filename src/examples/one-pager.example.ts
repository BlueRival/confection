import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'One-pager',
  group: 'Documents',
  description:
    'A fact sheet on one page: what it is, who it is for, and how to use it. It is a `document-page` with `stat-block` figures, and a `grid` or a `stack` for the sections.',
  samples: [
    {
      name: 'Fact sheet with two columns',
      html: `<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--compact-margins"
    aria-label="One-pager, 1 page"
  >
    <div class="cf-document-page__body">
      <header class="cf-cluster cf-cluster--between">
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
        <p class="cf-caption-text">Fact sheet, October 30, 2026</p>
      </header>
      <h1 class="cf-heading cf-heading--headline-lg">Project portal</h1>
      <p class="cf-lead-paragraph">
        The project portal is the single place where department staff request
        projects, track approvals, and see their monthly cost.
      </p>
      <section class="cf-document-page__figures" aria-label="Key facts">
        <p class="cf-document-page__figures-period">
          Third quarter of 2026, compared with the second quarter
        </p>
        <ul class="cf-document-page__figure-list" role="list">
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Departments on the platform</p>
              <p class="cf-stat-block__value">4</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>No
                change</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Projects</p>
              <p class="cf-stat-block__value">212</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>19</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Quarterly spend</p>
              <p class="cf-stat-block__value">$1.28M</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>8.0
                percent</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Days to approve</p>
              <p class="cf-stat-block__value">1.8</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease
                of </span>0.4</span><span class="cf-stat-block__context">since
                Q2 2026</span>
              </p>
            </div>
          </li>
        </ul>
      </section>
      <div class="cf-grid cf-grid--cols-2">
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">What it is</h2>
          <p>
            The project portal is where department staff request projects, track
            approvals, and see monthly cost. It replaces requests by email and
            spreadsheet.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">Who can use it</h2>
          <p>
            Department chief technology officers, IT directors, and the project
            owners they name. Each department names 2 portal administrators.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">
            How to request a project
          </h2>
          <ol class="cf-ordered-list">
            <li>Sign in to the portal with your office account.</li>
            <li>Select <strong>Request a project</strong>.</li>
            <li>
              Enter the department, workload, environment, and cost center.
            </li>
            <li>
              Select <strong>Submit request</strong>. The platform team replies
              in 2 business days.
            </li>
          </ol>
        </section>
      </div>
      <cf-key-value-list variant="inline">
        <cf-key-value-list-row label="Team">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Mailbox">Records office mailbox</cf-key-value-list-row>
        <cf-key-value-list-row label="Web">Project portal</cf-key-value-list-row>
      </cf-key-value-list>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">
          Internal | OFC-FS-001 | Updated October 30, 2026
        </p>
      </div>
    </div>
  </section>
</div>`,
    },
    {
      name: 'Fact sheet with one column',
      html: `<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--compact-margins"
    aria-label="One-pager, 1 page"
  >
    <div class="cf-document-page__body">
      <header class="cf-cluster cf-cluster--between">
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
        <p class="cf-caption-text">Fact sheet, October 30, 2026</p>
      </header>
      <h1 class="cf-heading cf-heading--headline-lg">Project portal</h1>
      <p class="cf-lead-paragraph">
        The project portal is the single place where department staff request
        projects, track approvals, and see their monthly cost.
      </p>
      <section class="cf-document-page__figures" aria-label="Key facts">
        <p class="cf-document-page__figures-period">
          Third quarter of 2026, compared with the second quarter
        </p>
        <ul class="cf-document-page__figure-list" role="list">
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Departments on the platform</p>
              <p class="cf-stat-block__value">4</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--none"><span class="cf-visually-hidden-text"></span>No
                change</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Projects</p>
              <p class="cf-stat-block__value">212</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>19</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Quarterly spend</p>
              <p class="cf-stat-block__value">$1.28M</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
                of </span>8.0
                percent</span><span class="cf-stat-block__context">since Q2
                2026</span>
              </p>
            </div>
          </li>
          <li class="cf-document-page__figure">
            <div class="cf-stat-block">
              <p class="cf-stat-block__label">Days to approve</p>
              <p class="cf-stat-block__value">1.8</p>
              <p class="cf-stat-block__footer">
                <span class="cf-stat-block__delta cf-stat-block__delta--decrease cf-stat-block__delta--positive"><span class="cf-visually-hidden-text">Decrease
                of </span>0.4</span><span class="cf-stat-block__context">since
                Q2 2026</span>
              </p>
            </div>
          </li>
        </ul>
      </section>
      <div class="cf-stack">
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">What it is</h2>
          <p>
            The project portal is where department staff request projects, track
            approvals, and see monthly cost. It replaces requests by email and
            spreadsheet.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">Who can use it</h2>
          <p>
            Department chief technology officers, IT directors, and the project
            owners they name. Each department names 2 portal administrators.
          </p>
        </section>
        <section class="cf-stack">
          <h2 class="cf-heading cf-heading--title-md">
            How to request a project
          </h2>
          <ol class="cf-ordered-list">
            <li>Sign in to the portal with your office account.</li>
            <li>Select <strong>Request a project</strong>.</li>
            <li>
              Enter the department, workload, environment, and cost center.
            </li>
            <li>
              Select <strong>Submit request</strong>. The platform team replies
              in 2 business days.
            </li>
          </ol>
        </section>
      </div>
      <cf-key-value-list variant="inline">
        <cf-key-value-list-row label="Team">Records office platform team</cf-key-value-list-row>
        <cf-key-value-list-row label="Mailbox">Records office mailbox</cf-key-value-list-row>
        <cf-key-value-list-row label="Web">Project portal</cf-key-value-list-row>
      </cf-key-value-list>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">
          Internal | OFC-FS-001 | Updated October 30, 2026
        </p>
      </div>
    </div>
  </section>
</div>`,
    },
  ],
};
