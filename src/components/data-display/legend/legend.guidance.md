## When to use

- Name the series of a chart when direct labels on the chart do not fit.
- Show the value of each series next to its name, such as spend by service.
- Explain a map or a diagram that uses color to separate categories.
- Let a reader switch the series of a chart off and on: set `interactive`. Each entry is then a button, and the chart listens for `cf-series-toggle`.
- Say what the shapes, the lines and the frames of a diagram mean: give each entry the `symbol` and the settings of the node, the connector or the group that it explains, and group the entries in sections.

## When not to use

- A chart with room for direct labels: label the marks directly.
- Status meanings: use `status` or `badge`, which carry text and a shape.
- A list of categories on a card: use `tag`.

## Content rules

1. A label is the series name in the same words as the chart, in sentence case, 1 to 3 words, with no final period.
2. The order of the entries equals the order of the series in the chart.
3. Use at most 8 entries. Group the rest as "Other", which takes color 8.
4. A value uses the same format as the chart data labels and the same unit for every entry.
5. A section has a title of 1 or 2 words, such as "Shapes" and "Lines". Use sections when a legend explains more than one kind of mark.
6. A legend on a diagram has the heading "Legend" and a frame.
7. A chart with more than 3 series adds a second cue to the marks, such as direct labels or patterns, because the swatch color alone does not separate them.

## Accessibility

- 1.4.1 Use of color: the swatch shape separates areas, lines, and points from each other, and the label gives the name. A chart with more than 3 series adds a second cue to the marks.
- 1.4.11 Non-text contrast: every swatch color meets 3:1 against `color.background.canvas` in both modes.
- 1.3.1 Info and relationships: the legend is a list, and each section is a list that has the title of the section as its name. The swatch has `aria-hidden="true"`. The chart itself carries the text description of its data.
- 4.1.2 Name, role, value: an entry that can be pressed is a button with `aria-pressed`. The last series that shows stays on, and a status line says each change.
- 2.5.8 Target size (minimum): a button is at least as tall as a small control.
- In forced colors mode the swatch keeps its color, because the color is the content of the legend.
- ARIA pattern: none.

## Related items

- `stat-block`, `metric-strip`: figures shown beside a chart.
- `status`, `badge`: status words, which a legend does not state.
