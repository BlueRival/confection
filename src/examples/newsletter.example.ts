import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Newsletter',
  group: 'Emails',
  description:
    'A newsletter on paper: a masthead, and articles that run from one column to the next. It is a `document-page` with a `heading` and a `divider` over `text-columns`.',
  samples: [
    {
      name: 'First page of a newsletter',
      html: `<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--narrow-margins"
    aria-label="Platform Update, page 1 of 2"
  >
    <div class="cf-document-page__body">
      <svg width="48" height="48" viewBox="0 0 48 48" role="img" aria-label="Logo">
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
        <circle cx="24" cy="24" r="3" style="fill: var(--cf-color-text-on-brand)"></circle>
      </svg>
      <header class="cf-stack cf-stack--tight">
        <h1 class="cf-heading cf-heading--display-sm">Platform Update</h1>
        <p class="cf-eyebrow-label">November 2026 | Issue 11</p>
      </header>
      <hr class="cf-divider cf-divider--strong" />
      <div class="cf-text-columns">
        <article>
          <h2 class="cf-heading cf-heading--headline-sm cf-text-columns__across">
            Project portal opens November 16
          </h2>
          <p class="cf-lead-paragraph">
            Requests move from email to the portal, and every department gets a monthly cost view.
          </p>
          <p>
            The project portal opens to all departments on November 16, 2026. Staff request
            projects, track approvals, and see monthly cost in one place.
          </p>
          <p>
            Each department names 2 portal administrators by November 13, 2026. Administrators add
            the project owners who may submit requests.
          </p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">Project IDs follow a new naming standard</h2>
          <p>
            Standard PLAT-STD-009 takes effect on November 16, 2026. Every new project ID has the
            form department-workload-environment, such as parks-portal-prod.
          </p>
          <p>
            Existing projects keep their IDs. The portal rejects a request whose ID does not follow
            the standard.
          </p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">Virtual machine discount ends November 30</h2>
          <p>
            The current committed use discount price ends on November 30, 2026. The office asks the
            Chief Technology Officer for a decision by November 20.
          </p>
          <p>A 12-month commitment of $18,500 per month saves about $61,000 over the year.</p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">Critical findings fell to 3</h2>
          <p>
            Open Critical security findings fell from 5 to 3 in October 2026. One of the 3 is past
            its 7-day fix target.
          </p>
        </article>
      </div>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Public</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular"
            ><span>Page </span
            ><span class="cf-page-number__current">1</span
            ><span> of </span
            ><span class="cf-page-number__total">2</span></span
          >
        </p>
      </div>
    </div>
  </section>
</div>`,
    },
    {
      name: 'Second page, with a table across both columns',
      html: `<div class="cf-document-page__canvas">
  <section
    class="cf-document-page cf-document-page--narrow-margins"
    aria-label="Platform Update, page 2 of 2"
  >
    <div class="cf-document-page__header">
      <div class="cf-running-header-and-footer__header">
        <p class="cf-running-header-and-footer__start">Platform Update</p>
        <p class="cf-running-header-and-footer__end">November 2026 | Issue 11</p>
      </div>
    </div>
    <div class="cf-document-page__body">
      <div class="cf-text-columns">
        <div class="cf-text-columns__across">
          <div class="cf-table__wrapper">
            <table class="cf-table cf-table--compact">
              <caption class="cf-table__caption">
                Spend by department, third quarter of 2026
              </caption>
              <thead class="cf-table__head">
                <tr class="cf-table__row">
                  <th scope="col" class="cf-table__header-cell">Department</th>
                  <th scope="col" class="cf-table__header-cell cf-numeric-cell">Q3 2026 (USD)</th>
                  <th scope="col" class="cf-table__header-cell cf-numeric-cell">Change</th>
                </tr>
              </thead>
              <tbody class="cf-table__body">
                <tr class="cf-table__row">
                  <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                    Parks department
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">412,300</td>
                  <td class="cf-table__cell cf-numeric-cell">up 6.1 percent</td>
                </tr>
                <tr class="cf-table__row">
                  <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                    Transit agency
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">318,900</td>
                  <td class="cf-table__cell cf-numeric-cell">up 5.9 percent</td>
                </tr>
                <tr class="cf-table__row">
                  <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                    Library district
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">287,100</td>
                  <td class="cf-table__cell cf-numeric-cell">up 9.4 percent</td>
                </tr>
                <tr class="cf-table__row">
                  <th scope="row" class="cf-table__cell cf-table__cell--row-header">
                    Water utility
                  </th>
                  <td class="cf-table__cell cf-numeric-cell">189,400</td>
                  <td class="cf-table__cell cf-numeric-cell">up 32.5 percent</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <article>
          <h2 class="cf-heading cf-heading--title-md">Office hours for department IT directors</h2>
          <p>
            The platform team holds an open session on November 9, 2026 at 10:00 UTC. Bring
            questions about the portal, project IDs, or the cost view.
          </p>
        </article>
        <article>
          <h2 class="cf-heading cf-heading--title-md">Audit logs are on in 200 of 212 projects</h2>
          <p>
            The 12 projects that do not export data access audit logs to the organization log sink
            are in 3 departments. The platform team contacts each owner by November 20, 2026.
          </p>
        </article>
      </div>
    </div>
    <div class="cf-document-page__footer">
      <div class="cf-running-header-and-footer__footer">
        <p class="cf-running-header-and-footer__start">Public</p>
        <p class="cf-running-header-and-footer__end">
          <span class="cf-page-number cf-page-number--tabular"
            ><span>Page </span
            ><span class="cf-page-number__current">2</span
            ><span> of </span
            ><span class="cf-page-number__total">2</span></span
          >
        </p>
      </div>
    </div>
  </section>
</div>`,
    },
  ],
};
