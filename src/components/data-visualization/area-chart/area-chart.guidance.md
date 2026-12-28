## When to use

- Show one series whose size matters, such as stored data, active sessions, or daily spend. The area starts at zero.
- Show how a total splits into parts and how both move, such as daily spend by service: give 2 to 5 series. Each is a band on the one before it.
- Show a series or a total with a budget or a limit drawn across it.

## When not to use

- The distance from zero is not meaningful, such as a rate that stays between 97% and 99%: use `line-chart`, which can start above zero.
- The reader compares the paths of the parts with each other: use `line-chart`, because every band but the first sits on a moving line.
- The values are counts for separate periods: use `bar-chart`, with `stacked` for parts.
- There are more than 5 parts: group the smallest as "Other", or use `data-table`.
- The parts can be below zero: use `bar-chart` with several series.
- The trend sits beside a number, in a table cell or a tile: use `sparkline`.

## Content rules

1. Name the chart for what it measures and for which period: "Daily spend by service, October 2026".
2. Name each part with a noun: "Compute", "Storage". Keep part names under 16 characters and put "Other" last.
3. A single series has no legend, so the title carries its name.
4. Name a reference line with a noun and its value: "Daily budget, $2,600".
5. Write the summary as one sentence that states the finding.
6. Use sentence case and no final period on titles. The summary ends in a period.

## Accessibility

- 1.1.1 Non-text content: the plot has a name, and the summary states the main finding in text. The data table holds the same values.
- 1.3.1 Info and relationships: the data table uses a caption, column headers, and a row header for each category.
- 1.4.1 Use of color: the values are written as text (tooltip, reading, and table), and every part is named in text in the legend. Bands are told apart by their order and by the line along each top edge.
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

- `line-chart`: the same dates with a value axis that may start above zero, and series that are not parts of a total.
- `bar-chart`: the same parts as stacked bars, for measures counted per period.
- `sparkline`: the same trend with no axes.
- `legend`: names the parts.
- `chart-axis`, `chart-tooltip`: the parts every chart shares.
