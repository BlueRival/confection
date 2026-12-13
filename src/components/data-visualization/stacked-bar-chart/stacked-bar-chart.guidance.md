## When to use

- Show how each account's spend splits across services, such as compute, storage, networking, and BigQuery.
- Compare totals and the make-up of each total at the same time, with up to 5 parts.
- Show categories with long names. The names read in full at the left.
- Compare several wholes on one shared axis.

## When not to use

- The reader compares the parts with each other and not the totals: use `horizontal-bar-chart` for each part.
- There is one whole: use `horizontal-bar-chart` to rank the parts, or `donut-chart` for up to 6 parts.
- There are more than 6 parts in a bar: group the smallest as "Other", or use `data-table`.
- The categories are dates: use `stacked-column-chart`.
- The parts are side by side and not one on top of another: use `grouped-bar-chart`.

## Content rules

1. Name the chart for what it measures and for which period: "Service spend by account and service, October 2026".
2. Name each part with a noun: "Compute", "Storage". Keep part names under 16 characters.
3. Limit a bar to 5 parts. Group the smallest into "Other" and put "Other" last.
4. Write the summary as one sentence that states the finding.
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
- Text inside a block is white, or dark on the gold slot, and meets 4.5:1 against the block. A block with no room for its text has no label.

## Related items

- `horizontal-bar-chart`: the same layout with one value for each bar.
- `stacked-column-chart`: parts stacked over dates.
- `legend`: names the parts.
- `donut-chart`: the split of one whole.
- `chart-axis`, `chart-tooltip`, `chart-data-table`: the parts every chart shares.
