## When to use

- Daily uptime of a service on a status page, such as the Cloud Run platform or the login service.
- Any series of 30 to 120 periods where each period has one of a few statuses.

## When not to use

- A measured value for each day: use `column-chart` or `line-chart`.
- The status of the service right now: use `status-pill` or `status-indicator`.
- Parts of a whole: use `proportion-bar`.
- Several services in one chart: use one status strip for each service, each with its own heading.

## Content rules

1. The `label` names the service and the period: "Cloud Run platform, status for the last 90 days".
2. The `summary` counts the days: "The platform was operational on 86 of 90 days. The only outage was September 8, 2026."
3. A `note` states what happened and when, with times in UTC: "Regional network fault, 02:10 to 04:25 UTC." Notes for operational days are empty.
4. Status names are Operational, Degraded, Outage, and No data. Do not rename them in one place only.

## Accessibility

- 1.1.1 Non-text content: the strip is `aria-hidden`. The `summary` states the finding, and the data table holds every day with its status and note.
- 1.3.1 Info and relationships: the chart is a `figure`. The strip is a labelled group that is described by the summary.
- 1.4.1 Use of color: block height and the legend text carry the status as well as the color.
- 1.4.11 Non-text contrast: each status color has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every day can be read with the arrow keys.
- 2.4.7 Focus visible: the strip shows the focus ring.
- 2.5.8 Target size (minimum): the table disclosure is at least 24 px tall. The blocks are not activation targets.
- 4.1.3 Status messages: the live region announces each reading, such as "September 8, 2026: Outage. Regional network fault, 02:10 to 04:25 UTC."
- ARIA pattern: None. The strip is a `group` with a name, and the live region announces readings.

## Related items

- `status-pill`, `status-indicator`: the status right now.
- `proportion-bar`: parts of a whole in one bar.
- `chart-empty-state`: the display when there is no history.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
