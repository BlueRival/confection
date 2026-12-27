## When to use

- Report the headline figures of a program, such as service projects in production and spend against budget.
- Open a section with its main numbers before the detail slides.

## When not to use

- A trend over time: use `chart-slide`.
- More than 6 figures or figures with many attributes: use `table-slide`.
- One number that is the whole message: use `quote-slide` with the number as the statement.

## Content rules

1. The title states what the figures show: "Cloud adoption grew on every measure in October".
2. Cell labels name the measure: "Workloads in production", "Spend against budget", "Open critical findings".
3. Figures use digits, comma separators, and the unit symbol: "47", "$412K", "4". Percentages read "88 percent".
4. A comparison line names the direction in words: "Up 6 from September".
5. The source line reads "Source: Service billing export and Security Command Center, October 31, 2026".
6. Example set of 6: Workloads in production 47; Accounts onboarded 7 of 19; Spend against budget 88 percent; Open critical findings 4; Median project request time 3 days; Landing zone uptime 99.95 percent.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, period, cells left to right then top to bottom (label, figure, comparison), source line, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.4.1 Use of color: the comparison line carries the direction in words and the good or bad meaning in a shape.
- 1.3.1 Info and relationships: each cell is a group of label, figure, and comparison, read in that order.
- ARIA pattern: none.

## Related items

- `metric-strip`, `stat-block`, `metric-card`: the web equivalents of a figure cell.
- `chart-slide`: the trend behind a figure.
- `big-number-block`: the large figure part.
