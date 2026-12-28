## When to use

- Show one headline figure with its change and a small trend, such as monthly cloud spend for the last 12 months.
- Show a row of figures that each link to a report, on a dashboard.

## When not to use

- Several figures that share a period and need no chart or link: use `metric-strip`.
- A number with no border and no chart: use `stat-block`.
- A chart that needs axes, a legend, or a data table: use `chart-layout`.
- Several facts about one subject: use `card` with a `key-value-list` in it.

## Content rules

1. The label, value, delta, and context follow the content rules of `stat-block`.
2. The chart shows at most 24 points and one line. It has no axis, no legend, and no tooltip.
3. The chart label states the span and the direction in one sentence: "Monthly cloud spend, November 2025 to October 2026, fell from $498K to $412K".
4. The link text names the report: "View cost report".
5. The drawing of the chart is 5 wide to 1 high, such as `viewBox="0 0 160 32"`, so the line runs from one edge of the card to the other. The line has `vector-effect: non-scaling-stroke`, so it keeps its thickness when the card gets wider.
6. The delta carries the change as text. The chart is a supporting picture and never the only place a fact appears.

## Accessibility

- 1.1.1 Non-text content: the chart is an image with a text alternative that states the span and the trend.
- 1.4.1 Use of color: the trend is given by the shape of the line and by the delta text.
- 1.4.11 Non-text contrast: the line meets 3:1 against the card surface in both modes. The area fill is decoration.
- 1.3.1 Info and relationships: the stat block keeps its label before its value in reading order.
- 2.5.8 Target size (minimum): the link is at least 24 by 24 CSS pixels.
- ARIA pattern: none. The chart uses `role="img"` with `aria-label`.

## Related items

- `card`: the shell.
- `stat-block`: the figure.
- `sparkline`: the chart on its own.
- `metric-strip`: a row of stat blocks without cards.
- `key-value-list`: several labeled facts, in a `card`.
