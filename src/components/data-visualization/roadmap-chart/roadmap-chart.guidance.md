## When to use

- A plan for 4 to 12 quarters with 5 to 20 initiatives, such as the platform roadmap of the Example Company support team.
- Initiatives that belong to themes or teams, which become the lanes.
- A report that says what is planned, in progress, and done at a given date.

## When not to use

- Tasks with exact start and end dates, progress, and dependencies: use `gantt-chart`.
- A short list of dated events: use an ordered list or `timeline-slide`.
- More than 20 initiatives: show one roadmap chart for each group of lanes.
- A plan for less than 2 quarters: use `gantt-chart`.

## Content rules

1. The `label` states the plan and the period: "Platform roadmap, Q3 2026 to Q4 2027".
2. Initiative names name the outcome: "Container image compliance", "Single sign-on for every account". Keep them under 40 characters.
3. Lane names are themes or teams: "Security", "Account onboarding".
4. Status words are Planned, In progress, and Done. Do not add "On track" or "At risk" to this chart; use `status` elsewhere for health.
5. The `summary` is one sentence with counts: "2 initiatives are done, 6 are in progress, and 5 are planned for 2027."

## Accessibility

- 1.1.1 Non-text content: the plot is `aria-hidden`. The `summary` states the finding, and the data table holds every initiative with its lane, quarters, and status as text.
- 1.3.1 Info and relationships: the chart is a `figure`. The plot is a labelled group that is described by the summary.
- 1.4.1 Use of color: status is carried by the bar style, a shape, and a word. The bars share one color.
- 1.4.3 Contrast (minimum): text on a done bar uses the on-solid text token, and text on the other bars is the primary text color, each at 4.5:1 or more.
- 1.4.11 Non-text contrast: the outlines and the solid bar have at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: every initiative can be read with the arrow keys.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 2.5.8 Target size (minimum): the line that opens the data table is at least 24 px tall. Bars are read by hover and focus only.
- 4.1.3 Status messages: the live region announces each reading.
- ARIA pattern: None. The plot is a `group` with a name, and the live region announces readings.

## Related items

- `gantt-chart`: tasks with dates, progress, and dependencies.
- `reference-line`: the today line.
- `chart-empty-state`: the display when there are no initiatives.
- `status`, `legend`: the status words and the key.
- `chart-axis`, `chart-tooltip`, `chart-data-table`: the parts it reuses.
- `phased-plan-sequence`: the layout that places a plan next to its phases.
