## When to use

- Compare one measure across 3 to 12 categories, such as October 2026 spend for each account.
- Show a count for each class, such as open findings for each severity.
- Show change above and below zero, such as the change in budget from September for each account.
- Show the highest and the lowest value at a glance. The highest bar carries its value.

## When not to use

- The category names are long or there are more than 12 categories: use `horizontal-bar-chart`.
- The categories are days or other periods in order, and there are many of them: use `column-chart`.
- Each bar splits into parts: use `stacked-bar-chart`.
- The values are a trend over time: use `line-chart`.
- The categories are parts of one whole: use `donut-chart` for up to 6 parts, or `horizontal-bar-chart` to rank them.
- One number is the story: use `metric-card`.

## Content rules

1. Name the chart for what it measures and for which period: "Service spend by account, October 2026".
2. Write the summary as one sentence that states the finding: "Ridgeline Outfitters spent the most in October 2026, $73,910."
3. Name the unit once, in the title or the value label of the table, and let ticks and labels carry the number.
4. Write category names as people say them. Use full account names when they fit and the short name when they do not.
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

- `horizontal-bar-chart`: long names or many categories.
- `column-chart`: values by date or period.
- `stacked-bar-chart`: bars that split into parts.
- `chart-axis`, `chart-tooltip`, `chart-data-table`: the parts every chart shares.
- `legend`: names the series of any chart with 2 or more series.
