## When to use

- A project plan of 5 to 40 tasks with start and end dates, such as the migration of an account workload to service in phases.
- A schedule where the order of tasks matters, with optional dependencies between them.
- A status report that shows progress for each task.
- A roadmap: initiatives by quarter or by month in lanes, with no task detail. Set `layout="lanes"`. Each phase with a `key` is a lane, and each bar shows its `status`: planned, in progress or done.

## When not to use

- A short list of dated events: use `timeline-slide` or an ordered list.
- Work remaining over time: use `line-chart` with a plan series.
- More than 40 tasks: show one gantt chart for each phase.

## Content rules

1. The `label` states the plan and the period: "Workload migration plan, 2026 to 2027".
2. Task names start with a verb: "Move the storefront portal". A name wraps to 2 lines in the list column, which is at most a third of the width, and is cut with an ellipsis only when 2 lines are not enough; the full name is in the tooltip and the table.
3. Phase names say what the phase is: "Landing zone", "Wave 1: storefront and invoices".
4. The `summary` is one sentence with a figure and a date: "Wave 1 is on schedule, and its go-live is December 7, 2026."
5. In lanes, a name is a noun phrase of 2 to 5 words: "Container image compliance". A lane holds 1 to 4 bars, and a chart holds 3 to 6 lanes and 4 to 8 periods.
6. Dates are written "Mar 2 to Apr 24" in narrow rows and "March 2, 2026 to April 24, 2026" in the tooltip and the table.

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every task with its dates, progress, and dependencies as text.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: phase names are in the legend and the table. Progress is a share of the bar and a number in the table. Milestones are diamonds. In lanes, a status is a shape, the style of the bar and a word.
- 1.4.11 Non-text contrast: each phase color has at least 3:1 contrast with the surface in both modes, and the bar outline carries the bar edge.
- 2.1.1 Keyboard: every task can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the line that opens the data table is at least 24 px tall. Rows are read by hover and focus only.
- 4.1.3 Status messages: the live region announces each task reading.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `reference-line`: the today line.
- `empty-state`: the display when there are no tasks.
- `chart-axis`, `chart-tooltip`, `legend`: the parts it reuses.
- `phased-plan-sequence`: the layout that places a plan next to its phases.
- `chart-with-table-fallback`: the rules for the summary and the data table.
