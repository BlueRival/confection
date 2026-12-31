## When to use

- Show how many people or items remain at each step of a process that they go through in order, such as a purchase, an application, or a permit request.
- Show which step loses the most, so the team knows where to look first.
- The process has 3 to 8 steps, and every item starts at the first one.
- Set `shape` to `columns` when the reader compares the steps: the heights stand on one line, and the loss stands between two of them. Set it to `smooth` when the reader needs
  the overall picture of one process that narrows.

## When not to use

- The categories are not steps of one process: use `chart` with horizontal bars.
- The parts add up to a whole: use `pyramid-chart`, `pie-chart`, or `proportion-bar`.
- The chart shows gains and losses that lead to a total: use `waterfall-chart`.
- Items can skip a step or go back, so a later step can be larger than an earlier one: use `chart`.
- The chart compares two funnels: use `chart` with one series for each.

## Content rules

1. Name the chart for the process: "Online orders, from visit to purchase".
2. Write the summary as one sentence that names the result or the largest loss: "One visitor in ten bought something."
3. Give the steps in the order they happen. Never sort them by size.
4. Name each step for what happened in it, with a verb in the past: "Added to cart", "Started checkout".
5. Count the same thing at every step. Do not count visits in one step and people in the next.
6. Keep a step that has no value in its place. The chart shows "No data" there.
7. Say in the page what period the numbers cover.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds every value and share.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each stage.
- 1.4.1 Use of color: the color is not needed to read the chart. The size of a stage and the text beside it show the value.
- 1.4.3 Contrast (minimum): names, values, shares, and the summary meet 4.5:1 and use text tokens.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and long names wrap. In a narrow container the stages stand under each other.
- 1.4.11 Non-text contrast: the stages meet 3:1 against the surface in both modes. The faint slopes between the columns repeat what the columns show.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip. It repeats what the reading and the table also give.
- 2.1.1 Keyboard: every stage is reachable with the arrow keys, and the table opens with Enter or Space.
- 2.3.3 Animation from interactions: nothing in the chart is animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- Forced colors: the stages draw in `CanvasText`, and the slopes become outlines.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its stages.

## Related items

- `chart-layout`: the title, takeaway, legend, and freshness line around the chart.
- `chart`: one value for each category, in any order.
- `waterfall-chart`: how gains and losses lead from one total to another.
- `stepper`: the steps of a process that the reader is in.
