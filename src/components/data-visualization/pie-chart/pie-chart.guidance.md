## When to use

- Show how one whole splits into 3 to 5 clearly different parts, such as findings by status.
- Show the total and its split together: set `donut`. The total stands in the middle of the ring, which holds up to 6 parts.
- Show a part-to-whole result in a small space where the reader needs only the rough size of each part.

## When not to use

- There are more parts: use `bar-chart` with horizontal bars. The smallest parts here fold into "Other", which hides them.
- The reader compares similar shares, such as 24% and 27%, or ranks the parts: use `bar-chart` with horizontal bars, because people read length better than angle.
- There are 2 parts, or 1 value against a limit: use a number, or `meter-and-progress-chart`.
- The whole changes over time: use `area-chart` with several series, or `bar-chart` with `stacked`.
- The page needs a thin split beside a figure: use `proportion-bar`.

## Content rules

1. Name the chart for what it splits and for which period: "Security findings by status, October 2026".
2. Name each part with a noun: "Open", "In progress". Keep part names under 24 characters.
3. Write the `center-label` of a ring as what the total counts: "Open findings", not "Total" when a better name exists.
4. Write the summary as one sentence that states the finding.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each row.
- 1.4.1 Use of color: the shares are written as text (legend, tooltip, reading, and table), and every part is named in text in the legend. Colors are never the only way to tell parts apart.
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
- Text inside a wedge is white, or dark on the gold slot and on Other, and meets 4.5:1 against the wedge. A wedge with no room for its text has no label.

## Related items

- `bar-chart`: ranks the parts, and holds many parts or similar shares.
- `proportion-bar`: the same split as one bar.
- `treemap`: a whole with 20 or more parts.
- `legend`: names the parts.
- `chart-tooltip`: the part every chart shares.
