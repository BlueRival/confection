## When to use

- Compare the same cycle two or three times, where the end meets the start: the months of this year and of last year, or the hours of a weekday and of a Sunday.
- The reader needs to see when the cycles differ, such as a busy season that starts earlier.
- There are 7 to 24 parts in the cycle.

## When not to use

- The categories are not a cycle: use `multi-series-line-chart`, or `radar-chart` for a profile of 3 to 6 measures.
- There is one cycle, and no value is below zero: use `radial-bar-chart`.
- The reader must read exact changes from one part to the next: use `multi-series-line-chart`. A slope is harder to judge around a circle than on a straight line.
- There are more than 3 cycles: use `heatmap`, with one row for each cycle.

## Content rules

1. Name the chart for the value and the cycle: "Energy use by month". When the values have a unit, name it too, as in "Energy use by month, in MWh", because the rings show only numbers. The chart also writes the unit once, in its upper left corner, where there is room for it.
2. Write the summary as one sentence that names the main finding: "Every month of this year so far used more energy than the same month of last year."
3. Give the parts in the order of the cycle, with its usual start first: 00:00, Monday, January. The first one is at the top.
4. Give every part of the cycle, also one that has no value yet. The line is broken there, and the part reads "No data".
5. Put the cycle the reader cares about most first. Its line is solid. The second is dashed, and the third is dotted.
6. Name each line for its cycle: "This year", not "Series 1".
7. Use names of up to 9 characters for the parts, such as "Jan" or "08:00". Longer names are cut on a narrow screen. When names have no room, some are left out at even steps, and the reading and the table still give every one.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every value.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: each line has its own pattern as well as its own color, and the legend shows both beside the name.
- 1.4.3 Contrast (minimum): names, the numbers of the rings, and the summary meet 4.5:1 and use text tokens. Numbers over a line have an edge in the color of the surface.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and the legend wraps.
- 1.4.11 Non-text contrast: the lines meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats what the reading and the table also give.
- 2.1.1 Keyboard: every category is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing in the chart is animated.
- 2.4.7 Focus visible: the plot shows the focus ring, and the category that is read has a dot on each line.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: lines draw in `CanvasText`, and their patterns tell them apart.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its categories.

## Related items

- `chart-card`: the card that holds the chart, its title, takeaway, and freshness line.
- `chart-axis`, `chart-tooltip`, `chart-data-table`, `legend`: the parts it reuses.
- `radial-bar-chart`: the values of one cycle.
- `multi-series-line-chart`: the same lines on a straight axis, for exact changes.
- `radar-chart`: a profile of 3 to 6 measures that are not a cycle.
