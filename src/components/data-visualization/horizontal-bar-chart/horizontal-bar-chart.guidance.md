## When to use

- Compare accounts or projects by name. The names are long and read in full at the left.
- Rank categories, such as October 2026 spend for each account, largest first.
- Show 8 to 30 categories. The chart grows taller with each one.
- Show a part-to-whole split with more than 6 parts, or parts that are close in size.

## When not to use

- There are 3 to 7 categories with short names: use `bar-chart`.
- The categories are dates or periods: use `column-chart`.
- Each bar splits into parts: use `stacked-bar-chart`.
- Few parts make up one whole and the share is the story: use `donut-chart`.
- The values include negatives: use `bar-chart`, which draws below zero.

## Content rules

1. Name the chart for what it measures and for which period: "Service spend by account, October 2026".
2. Write category names in full, such as "Northgate Clinic". Use the short name only when the consumer shows both.
3. Write the summary as one sentence that states the finding.
4. Keep names under 40 characters. A longer name is cut with an ellipsis, and the full name stays in the data table.
5. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every series is named in text.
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

- `bar-chart`: few categories with short names, or values below zero.
- `stacked-bar-chart`: the same layout with bars that split into parts.
- `donut-chart`: a few parts of one whole.
- `chart-axis`, `chart-tooltip`, `chart-data-table`: the parts every chart shares.
