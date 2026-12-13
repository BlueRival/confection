## When to use

- Show one value for each part of a cycle, where the end meets the start: the hours of a day, the days of a week, or the months of a year.
- The reader needs the shape of the cycle, such as when it is busy and when it is quiet, more than exact values.
- There are 7 to 24 parts.

## When not to use

- The categories are not a cycle: use `horizontal-bar-chart` or `column-chart`.
- The reader must compare close values: use `column-chart`. Bars on one straight line are easier to compare than bars around a circle.
- One cycle is compared with another, such as this year with last year: use `radial-line-chart`.
- The data covers many cycles, such as ten years: use `line-chart`.
- A value can be below zero: use `column-chart`. A bar here cannot go inward.
- The parts add up to a whole, and the shares matter: use `donut-chart`.

## Content rules

1. Name the chart for the value and the cycle: "Calls by hour of the day". When the values have a unit, name it too, as in "Energy use by month, in MWh", because the rings show only numbers. The chart also writes the unit once, in its upper left corner, where there is room for it.
2. Write the summary as one sentence that names the main finding: "Most calls come between 08:00 and 16:00."
3. Give the parts in the order of the cycle, with its usual start first: 00:00, Monday, January. The first one is at the top.
4. Give every part of the cycle, also one that has no value. Its place stays empty, and it reads "No data".
5. Use names of up to 9 characters, such as "Jan" or "08:00". Longer names are cut on a narrow screen. When names have no room, some are left out at even steps, and the reading and the table still give every one.
6. Give all parts the same length. A month with 28 days and one with 31 are close enough. A week beside a month is not.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every value.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the chart has one color. The place around the circle and the name tell the categories apart.
- 1.4.3 Contrast (minimum): names, the numbers of the rings, and the summary meet 4.5:1 and use text tokens. Numbers over a bar have an edge in the color of the surface.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container.
- 1.4.11 Non-text contrast: the bars meet 3:1 against the surface in both modes, with a space between them.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats what the reading and the table also give.
- 2.1.1 Keyboard: every category is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing in the chart is animated.
- 2.4.7 Focus visible: the plot shows the focus ring, and the bar that is read has an outline.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: bars draw in `CanvasText`, and the bar that is read has an outline in `Highlight`.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its categories.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `chart-axis`, `chart-tooltip`, `chart-data-table`: the parts it reuses.
- `column-chart`: the same values on one straight line, for close comparison.
- `radial-line-chart`: one cycle compared with another.
- `heatmap`: two cycles at once, such as hours by day of the week.
