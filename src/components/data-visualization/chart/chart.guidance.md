## When to use

- Compare one measure across categories, such as the spend of each team in October 2026. Bars are the default, and `type` changes them to lines or areas.
- Show how values change over dates, such as daily spend: set `type` to `line`. A label that is a day, such as 2026-10-01, is written as a date.
- Show how much there is in total over time and how it splits: set `type` to `area`, give `series` and set `stacked`.
- Compare 2 to 4 measures in each category, such as budget and actual spend: give `series`. The bars of a category stand side by side.
- Show how each category splits into parts, such as findings by severity for each team: give `series` and set `stacked`.
- Show a measure against its goal or plan: give one series the type `bar` and another the type `line`, or set `plan` for a dashed line.
- Rank categories with long names, or more than 12 of them: set `orientation` to `horizontal` and `sort` to `value`.
- Show what rose and what fell: set `color` to `sign`. Bars above and below zero have their own color, and each value has its sign.
- Show a trend beside a number, in a table cell or in a line of text: set `display` to `spark`. Set `expandable` when a person needs the exact values.

## When not to use

- Two measures have different units, such as money and percent: use two charts. This chart has one axis of values.
- The categories are parts of one whole: use `pie-chart` for up to 6 parts, or this chart with horizontal bars to rank them.
- The values can be below zero and split into parts: leave out `stacked`. A stack counts a value below zero as 0.
- Each bar has a start and an end: use `range-bar-chart`. Each change starts where the last one ended: use `waterfall-chart`.
- One number is the story: use `stat-block`.

## Content rules

1. Name the chart for what it measures and for which period: "Service spend by team, October 2026".
2. Write the summary as one sentence that states the finding: "Storefront spent the most in October 2026, $73,910."
3. Name the unit once, in the title or the value label of the table, and let ticks and labels carry the number.
4. Write category names as people say them. When they do not fit under the bars, use horizontal bars before you shorten the names.
5. Put the largest or the most important part first in a stack. Only the first part of every bar starts at the same line.
6. Keep the lines of one chart to 4. With more, each series gets a small chart of its own on the same scale.
7. Leave a missing value as `null`. The line then shows a gap, and a gap never looks like a zero.
8. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every series is named in text.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 1.1.1 Non-text content, with `display="spark"`: the small chart is an image whose name gives the first, last, lowest and highest value. Set `decorative` when a number beside it says the same.
- 1.4.1 Use of color, for lines: a plan is dashed, and the last value of each line has the name of its series beside it where there is room.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- `chart-layout`: a heading, a takeaway and filters around the chart.
- `range-bar-chart`: a low and a high value for each category.
- `waterfall-chart`: changes that add up to an end value.
- `radial-bar-chart`, `radial-line-chart`: the values of a cycle, such as the hours of a day, around a circle.
- `stat-block`: one number, with room for a small chart under it.
- `legend`: names the series.
