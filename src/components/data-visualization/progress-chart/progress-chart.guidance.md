## When to use

- Show spend to date against a budget for each account.
- Show the share of controls in place against the required share for each control family.
- Show 1 measure against its goal, such as applications moved to service against the target for the year.

## When not to use

- The task is running and the reader waits for it: use `progress-bar`.
- The value is a share of a natural whole with no target: use `ring-progress`.
- There is a limit on 1 value in a small element: use `progress-bar` with `measure`.
- The reader compares values with no target: use `bar-chart` with horizontal bars.
- The value splits into parts: use `proportion-bar`.

## Content rules

1. Name the chart for what it measures and for which period: "Spend against budget by account, 2026".
2. Name each measure with a noun phrase, in full: "Ridgeline Outfitters".
3. Write the target as a value in the same format as the value: "Target $620,000".
4. Write the summary as one sentence that states the finding, with the gap in numbers.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the value and the target are written as text (value labels, tooltip, reading, and table), and the target is a tick with a shape and a position, not a color.
- 1.4.3 Contrast (minimum): axis text, labels, and the summary meet 4.5:1. They use text tokens, never a series color.
- 1.4.4 Resize text and 1.4.10 Reflow: the plot redraws to the width of its container, and text keeps its size.
- 1.4.11 Non-text contrast: marks meet 3:1 against the surface in both modes.
- 1.4.13 Content on hover or focus: Escape dismisses the tooltip, and it stays until the pointer leaves or focus moves. The tooltip repeats values that the arrow-key reading and the data table also give, and it does not take the pointer.
- 2.1.1 Keyboard: every value is reachable with the arrow keys, and the data table opens with Enter or Space.
- 2.3.3 Animation from interactions: the chart does not animate on load, and under reduced motion the hover change is not animated.
- 2.4.7 Focus visible: the plot shows the focus ring.
- 4.1.2 Name, role, value: the plot has role `group` and a name with the chart title, its type, and how to read it.
- 4.1.3 Status messages: the active reading is announced through a polite live region.
- ARIA pattern: no APG pattern covers a chart. The plot is one focusable group, and arrow keys step through its values.

## Related items

- `progress-bar`: the same task as a bar for work that is running.
- `progress-bar`: a limit on 1 value, or the progress of 1 task, in a small element.
- `ring-progress`: one value as a share of a whole.
- `bar-chart`: values compared with no target.
- `chart-tooltip`: the part every chart shares.
