## When to use

- Show the levels of an order in which each level rests on a larger one, such as staff by level, customers by plan, or requests by support level.
- The levels are parts of one whole, so their shares add up to 100%.
- There are 3 to 6 levels.

## When not to use

- The levels are steps that people go through and leave: use `funnel-chart`.
- The parts have no order: use `pie-chart` or `proportion-bar`.
- The reader must compare close values: use `chart` with horizontal bars. The levels have the same height, so their size shows the order and not the value.
- The order has no numbers: use a list.

## Content rules

1. Name the chart for what the levels divide: "Staff by level", "Customers by plan".
2. Write the summary as one sentence that names the main finding: "Three of four people are staff."
3. Give the levels from the top down. The top level comes first in the data.
4. Name each level in one to three words.
5. Count every item in one level only, so the shares are true.
6. Split a level with `children` when its parts matter to the reader, into two to four parts with short names. The level then holds their sum.
7. Keep a level that has no value in its place. The chart shows "No data" there, and the shares leave it out.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every value and share.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each level.
- 1.4.1 Use of color: the shades follow the order and add nothing else. The name, the value, and a line to the shape tell the levels apart.
- 1.4.3 Contrast (minimum): names, values, shares, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and long names wrap. The parts of a level are listed beside the pyramid when their shapes have no room for text.
- 1.4.11 Non-text contrast: the levels meet 3:1 against the surface in both modes, with a space between them. The text on a shape meets 4.5:1.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats what the reading and the table also give.
- 2.1.1 Keyboard: every level is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing in the chart is animated.
- 2.4.7 Focus visible: the plot shows the focus ring, and the level that is read has an outline.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: levels draw in `CanvasText`, and the level that is read has an outline in `Highlight`.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its levels.

## Related items

- `chart-layout`: the title, takeaway, legend, and freshness line around the chart.
- `funnel-chart`: how many remain at each step of a process.
- `pie-chart`: parts of a whole that have no order.
- `proportion-bar`: parts of a whole in one line.
