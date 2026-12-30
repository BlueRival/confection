import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Revision history table',
  group: 'Documents',
  description: 'The approved versions of a document, the newest first, with a `tag` on the current one. It is a `heading` and a `table`.',
  samples: [
    {
      name: 'Three versions',
      html: `<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Revision
    history</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <section class="cf-stack" aria-labelledby="rev-heading-a">
      <h2 class="cf-heading cf-heading--headline-md" id="rev-heading-a">
        Revision history
      </h2>
      <div
        class="cf-table__wrapper"
        tabindex="0"
        role="region"
        aria-labelledby="rev-heading-a"
      >
        <table class="cf-table cf-table--compact">
          <thead class="cf-table__head">
            <tr class="cf-table__row">
              <th scope="col" class="cf-table__header-cell">Version</th>
              <th scope="col" class="cf-table__header-cell">Date</th>
              <th scope="col" class="cf-table__header-cell">Change</th>
              <th scope="col" class="cf-table__header-cell">Approved by</th>
            </tr>
          </thead>
          <tbody class="cf-table__body">
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.2
              </th>
              <td class="cf-table__cell" data-label="Date">Oct&nbsp;30,&nbsp;2026</td>
              <td class="cf-table__cell" data-label="Change">
                Added clause 4.6 on label values.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.1
              </th>
              <td class="cf-table__cell" data-label="Date">Aug&nbsp;14,&nbsp;2026</td>
              <td class="cf-table__cell" data-label="Change">
                Clarified the scope in clause 1.2 to include container services.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.0
              </th>
              <td class="cf-table__cell" data-label="Date">May&nbsp;7,&nbsp;2026</td>
              <td class="cf-table__cell" data-label="Change">
                First approved version.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Technology Officer
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span>Page
    </span><span class="cf-page-number__current">5</span><span> of
    </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`,
    },
    {
      name: 'Newest version marked current',
      html: `<div class="cf-running-header-and-footer cf-running-header-and-footer--preview">
  <header class="cf-running-header-and-footer__header">
    <span class="cf-running-header-and-footer__start">Quarterly cost
    report</span><span class="cf-running-header-and-footer__end">Revision
    history</span>
  </header>
  <div class="cf-running-header-and-footer__body">
    <section class="cf-stack" aria-labelledby="rev-heading-b">
      <h2 class="cf-heading cf-heading--headline-md" id="rev-heading-b">
        Revision history
      </h2>
      <div
        class="cf-table__wrapper"
        tabindex="0"
        role="region"
        aria-labelledby="rev-heading-b"
      >
        <table class="cf-table cf-table--compact">
          <thead class="cf-table__head">
            <tr class="cf-table__row">
              <th scope="col" class="cf-table__header-cell">Version</th>
              <th scope="col" class="cf-table__header-cell">Date</th>
              <th scope="col" class="cf-table__header-cell">Change</th>
              <th scope="col" class="cf-table__header-cell">Approved by</th>
            </tr>
          </thead>
          <tbody class="cf-table__body">
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.2
                <cf-tag label="Current"></cf-tag>
              </th>
              <td class="cf-table__cell" data-label="Date">Oct&nbsp;30,&nbsp;2026</td>
              <td class="cf-table__cell" data-label="Change">
                Added clause 4.6 on label values.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.1
              </th>
              <td class="cf-table__cell" data-label="Date">Aug&nbsp;14,&nbsp;2026</td>
              <td class="cf-table__cell" data-label="Change">
                Clarified the scope in clause 1.2 to include container services.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Information Security Officer
              </td>
            </tr>
            <tr class="cf-table__row">
              <th
                scope="row"
                class="cf-table__cell cf-table__cell--row-header"
                data-label="Version"
              >
                1.0
              </th>
              <td class="cf-table__cell" data-label="Date">May&nbsp;7,&nbsp;2026</td>
              <td class="cf-table__cell" data-label="Change">
                First approved version.
              </td>
              <td class="cf-table__cell" data-label="Approved by">
                Chief Technology Officer
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
  <footer class="cf-running-header-and-footer__footer">
    <span class="cf-running-header-and-footer__start">Internal</span><span class="cf-running-header-and-footer__end"><span class="cf-page-number"><span>Page
    </span><span class="cf-page-number__current">5</span><span> of
    </span><span class="cf-page-number__total">24</span></span></span>
  </footer>
</div>`,
    },
  ],
};
