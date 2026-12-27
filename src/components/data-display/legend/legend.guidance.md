## When to use

- Name the series of a chart when direct labels on the chart do not fit.
- Show the value of each series next to its name, such as spend by service.
- Explain a map or a diagram that uses color to separate categories.

## When not to use

- A chart with room for direct labels: label the marks directly.
- Status meanings: use `status-pill` or `badge`, which carry text and a shape.
- A list of categories on a card: use `tag`.

## Content rules

1. A label is the series name in the same words as the chart, in sentence case, 1 to 3 words, with no final period.
2. The order of the entries equals the order of the series in the chart.
3. Use at most 8 entries. Group the rest as "Other", which takes color 8.
4. A value uses the same format as the chart data labels and the same unit for every entry.
5. A chart with more than 3 series adds a second cue to the marks, such as direct labels or patterns, because the swatch color alone does not separate them.

## Accessibility

- 1.4.1 Use of color: the swatch shape separates areas, lines, and points from each other, and the label gives the name. A chart with more than 3 series adds a second cue to the marks.
- 1.4.11 Non-text contrast: every swatch color meets 3:1 against `color.background.canvas` in both modes.
- 1.3.1 Info and relationships: the legend is a list. The swatch has `aria-hidden="true"`. The chart itself carries the text description of its data.
- In forced colors mode the swatch keeps its color, because the color is the content of the legend.
- ARIA pattern: none.

## Related items

- `stat-block`, `metric-strip`: figures shown beside a chart.
- `status-pill`, `badge`: status words, which a legend does not state.
