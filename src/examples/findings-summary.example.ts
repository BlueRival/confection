import type { Example } from '../../spec-support/sample.ts';

export const example: Example = {
  title: 'Findings summary',
  group: 'Documents',
  description:
    'Open findings by severity, with the total, the change and what is late. It is a `stat-block`, a `table` with a `severity-swatch` in each row, and a `callout` for the most urgent finding.',
  samples: [
    {
      name: 'Severity table only',
      html: `<div class="cf-container">
  <div class="cf-stack">
    <p class="cf-caption-text">
      Security findings export, 212 projects in 4 departments, October 1 to
      October 28, 2026. Export read 2026-10-28 06:00 UTC.
    </p>
    <div class="cf-stat-block">
      <p class="cf-stat-block__label">Open findings, October 28, 2026</p>
      <p class="cf-stat-block__value">154</p>
      <p class="cf-stat-block__footer">
        <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
        of </span>2</span><span class="cf-stat-block__context">since
        September</span>
      </p>
    </div>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Open findings by severity, October 2026
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Severity</th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Findings
            </th>
            <th scope="col" class="cf-table__header-cell">
              Change since September
            </th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Overdue
            </th>
            <th scope="col" class="cf-table__header-cell">Fix target</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--critical">
                Critical
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">3</td>
            <td class="cf-table__cell">down 2</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>1</strong>
            </td>
            <td class="cf-table__cell">7 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--high">
                High
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">14</td>
            <td class="cf-table__cell">down 5</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>4</strong>
            </td>
            <td class="cf-table__cell">30 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--medium">
                Medium
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">41</td>
            <td class="cf-table__cell">up 3</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>6</strong>
            </td>
            <td class="cf-table__cell">90 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--low">
                Low
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">96</td>
            <td class="cf-table__cell">up 6</td>
            <td class="cf-table__cell cf-numeric-cell">0</td>
            <td class="cf-table__cell">180 days</td>
          </tr>
        </tbody>
        <tfoot class="cf-table__foot">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Total
            </th>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              154
            </td>
            <td class="cf-table__cell">up 2</td>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              11
            </td>
            <td class="cf-table__cell"></td>
          </tr>
        </tfoot>
      </table>
    </div>
    <div class="cf-callout cf-callout--error" role="note">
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
          1 Critical finding is past its 7-day fix target
        </p>
        <div class="cf-callout__body">
          <p>
            The public storage bucket in parks-portal-prod has been open for 21
            days. The Parks department project owner group fixes it.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>`,
    },
    {
      name: 'Severity table with top findings',
      html: `<div class="cf-container">
  <div class="cf-stack">
    <p class="cf-caption-text">
      Security findings export, 212 projects in 4 departments, October 1 to
      October 28, 2026. Export read 2026-10-28 06:00 UTC.
    </p>
    <div class="cf-stat-block">
      <p class="cf-stat-block__label">Open findings, October 28, 2026</p>
      <p class="cf-stat-block__value">154</p>
      <p class="cf-stat-block__footer">
        <span class="cf-stat-block__delta cf-stat-block__delta--increase"><span class="cf-visually-hidden-text">Increase
        of </span>2</span><span class="cf-stat-block__context">since
        September</span>
      </p>
    </div>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Open findings by severity, October 2026
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">Severity</th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Findings
            </th>
            <th scope="col" class="cf-table__header-cell">
              Change since September
            </th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Overdue
            </th>
            <th scope="col" class="cf-table__header-cell">Fix target</th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--critical">
                Critical
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">3</td>
            <td class="cf-table__cell">down 2</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>1</strong>
            </td>
            <td class="cf-table__cell">7 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--high">
                High
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">14</td>
            <td class="cf-table__cell">down 5</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>4</strong>
            </td>
            <td class="cf-table__cell">30 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--medium">
                Medium
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">41</td>
            <td class="cf-table__cell">up 3</td>
            <td class="cf-table__cell cf-numeric-cell">
              <strong>6</strong>
            </td>
            <td class="cf-table__cell">90 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              <span class="cf-severity-swatch cf-severity-swatch--low">
                Low
              </span>
            </th>
            <td class="cf-table__cell cf-numeric-cell">96</td>
            <td class="cf-table__cell">up 6</td>
            <td class="cf-table__cell cf-numeric-cell">0</td>
            <td class="cf-table__cell">180 days</td>
          </tr>
        </tbody>
        <tfoot class="cf-table__foot">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              Total
            </th>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              154
            </td>
            <td class="cf-table__cell">up 2</td>
            <td class="cf-table__cell cf-numeric-cell cf-numeric-cell--total">
              11
            </td>
            <td class="cf-table__cell"></td>
          </tr>
        </tfoot>
      </table>
    </div>
    <div class="cf-table__wrapper">
      <table class="cf-table cf-table--compact">
        <caption class="cf-table__caption">
          Highest findings, October 2026
        </caption>
        <thead class="cf-table__head">
          <tr class="cf-table__row">
            <th scope="col" class="cf-table__header-cell">ID</th>
            <th scope="col" class="cf-table__header-cell">Finding</th>
            <th scope="col" class="cf-table__header-cell">Severity</th>
            <th scope="col" class="cf-table__header-cell cf-numeric-cell">
              Age
            </th>
          </tr>
        </thead>
        <tbody class="cf-table__body">
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-1042
            </th>
            <td class="cf-table__cell">
              Storage bucket allows public
              access<br><span class="cf-caption-text">parks-portal-prod, Parks
              department application team</span>
            </td>
            <td class="cf-table__cell">
              <span class="cf-severity-swatch cf-severity-swatch--critical">
                Critical
              </span>
            </td>
            <td class="cf-table__cell cf-numeric-cell">21 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-1088
            </th>
            <td class="cf-table__cell">
              Firewall rule allows remote desktop from any
              address<br><span class="cf-caption-text">water-billing-prod, Water
              utility application team</span>
            </td>
            <td class="cf-table__cell">
              <span class="cf-severity-swatch cf-severity-swatch--critical">
                Critical
              </span>
            </td>
            <td class="cf-table__cell cf-numeric-cell">5 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-1091
            </th>
            <td class="cf-table__cell">
              Database instance has a public IP
              address<br><span class="cf-caption-text">library-catalog-prod,
              Library district application team</span>
            </td>
            <td class="cf-table__cell">
              <span class="cf-severity-swatch cf-severity-swatch--critical">
                Critical
              </span>
            </td>
            <td class="cf-table__cell cf-numeric-cell">2 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-0931
            </th>
            <td class="cf-table__cell">
              Service account key older than 90
              days<br><span class="cf-caption-text">transit-trip-planner-prod,
              Transit agency application team</span>
            </td>
            <td class="cf-table__cell">
              <span class="cf-severity-swatch cf-severity-swatch--high">
                High
              </span>
            </td>
            <td class="cf-table__cell cf-numeric-cell">64 days</td>
          </tr>
          <tr class="cf-table__row">
            <th scope="row" class="cf-table__cell cf-table__cell--row-header">
              SEC-2026-0987
            </th>
            <td class="cf-table__cell">
              Data access audit logs are
              off<br><span class="cf-caption-text">water-meters-prod, Water
              utility application team</span>
            </td>
            <td class="cf-table__cell">
              <span class="cf-severity-swatch cf-severity-swatch--high">
                High
              </span>
            </td>
            <td class="cf-table__cell cf-numeric-cell">41 days</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="cf-callout cf-callout--error" role="note">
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
          1 Critical finding is past its 7-day fix target
        </p>
        <div class="cf-callout__body">
          <p>
            The public storage bucket in parks-portal-prod has been open for 21
            days. The Parks department project owner group fixes it.
          </p>
        </div>
      </div>
    </div>
  </div>
</div>`,
    },
  ],
};
