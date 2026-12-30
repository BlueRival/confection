## When to use

- Show a cycle, where the end meets the start: the hours of a day, the days of a week, or the months of a year.
- The reader needs the shape of the cycle, such as when it is busy and when it is quiet, more than exact values.
- Compare the same cycle two or three times, such as the months of this year and of last year.
- There are 7 to 24 parts in the cycle.
- One cycle: bars, `type="bar"`. One value stands out, and a missing one leaves an empty place.
- Two or three cycles: lines, `type="line"`.
- One cycle against another that it is measured by, such as this year against last year: bars and a line. Set `type` on each entry of `series`.
- Two sets of bars fit side by side up to 12 parts. With more parts the bars are too thin to compare: use lines.

## When not to use

- The categories are not a cycle: use `chart`, or `radar-chart` for a profile of 3 to 6 measures.
- The reader must compare close values, or read exact changes from one part to the next: use `chart`. Marks on one straight axis are easier to compare than marks around a circle.
- There are more than 3 cycles: use `heatmap`, with one row for each cycle, or `chart` with `type="line"` for many years in a row.
- The parts add up to a whole, and the shares matter: use `pie-chart`.

## Content rules

1. Name the chart for the value and the cycle: "Energy use by month". When the values have a unit, name it too, as in "Energy use by month, in MWh", because the rings show only numbers. The chart also writes the unit once, in its upper left corner, where there is room for it.
2. Write the summary as one sentence that names the main finding: "Every month of this year so far used more energy than the same month of last year."
3. Give the parts in the order of the cycle, with its usual start first: 00:00, Monday, January. The first one is at the top.
4. Give every part of the cycle, also one that has no value yet. It has no bar and breaks the line, and it reads "No data".
5. Put the cycle the reader cares about most first. The first line is solid, the second dashed, and the third dotted.
6. Name each series for its cycle: "This year", not "Series 1".
7. Use names of up to 9 characters for the parts, such as "Jan" or "08:00". Longer names are cut on a narrow screen. When names have no room, some are left out at even steps, and the reading and the table still give every one.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every value.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: each line has its own pattern as well as its own color, and bars stand in the order of the legend, which shows a mark of each beside its name.
- 1.4.3 Contrast (minimum): names, the numbers of the rings, and the summary meet 4.5:1 and use text tokens. Numbers over a mark have an edge in the color of the surface.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and the legend wraps.
- 1.4.11 Non-text contrast: the bars and lines meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats what the reading and the table also give.
- 2.1.1 Keyboard: every category is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing in the chart is animated.
- 2.4.7 Focus visible: the plot shows the focus ring, and the category that is read has an outline on each bar and a dot on each line.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: bars and lines draw in `CanvasText`. The patterns tell the lines apart, and the bar that is read has an outline in `Highlight`.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its categories.

## Related items

- `chart-layout`: the title, takeaway, legend, and freshness line around the chart.
- `legend`: the key that it draws.
- `chart`: the same values on a straight axis, for close comparison.
- `heatmap`: two cycles at once, such as hours by day of the week.
- `radar-chart`: a profile of 3 to 6 measures that are not a cycle.
