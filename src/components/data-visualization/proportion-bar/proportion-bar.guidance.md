## When to use

- Show how one total splits into up to 6 parts, such as spend by service or open findings by severity.
- Put the make-up of a total in a table row or beside a figure, in the thin form.
- Show a whole at a glance with the share of each part printed in it, in the tall form.

## When not to use

- The reader compares the sizes of the parts with each other: use `bar-chart` with horizontal bars, which ranks them on one axis.
- The reader needs the exact values of the parts: use `pie-chart` with `donut` and its legend, or `data-table`.
- There is 1 value against a limit: use `meter-and-progress-chart`.
- The whole changes over time: use `area-chart` with several series, or `bar-chart` with `stacked`.
- There are several wholes to compare on one axis: use `bar-chart` with `stacked`.

## Content rules

1. Name the bar for what it splits and for which period: "Service spend by service, October 2026".
2. Name each part with a noun: "Compute", "Storage". Keep part names under 16 characters.
3. Limit the bar to 6 parts. Put "Other" last.
4. Write the summary as one sentence that states the finding.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the shares are written as text (tooltip, reading, and table), and every part is named in text in the legend. Part colors are never the only way to tell parts apart, because the order of the blocks matches the order of the legend.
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
- Text inside a block is white, or dark on the gold slot and on Other, and meets 4.5:1 against the block. A block with no room for its text has no label.

## Related items

- `pie-chart`: the same split as a circle or a ring, with values and shares in the legend.
- `bar-chart`: ranks the parts on one axis, and with `stacked` shows several wholes.
- `meter-and-progress-chart`: one value against a limit.
- `legend`: names the parts.
- `chart-tooltip`: the part every chart shares.
