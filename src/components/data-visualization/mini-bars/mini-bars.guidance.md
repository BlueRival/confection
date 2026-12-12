## When to use

- Show the last 7 days of a count in a table cell, such as failed sign-ins.
- Show a short series in a tile beside its current value.
- Show which period was the highest, or whether the last period rose or fell.

## When not to use

- The values form a long, continuous trend: use `sparkline`.
- The values are percentages on a fixed scale: use `percent-sparkline`.
- The reader needs to read exact values or the axis: use `column-chart` or `bar-chart`.
- There are more than 24 values: use `sparkline`, because bars are too thin to read.

## Content rules

1. Name the measure and the period in the accessible name: "Failed sign-ins, last 7 days".
2. Put the total or the current value as text beside the bars, in the same row or tile.
3. Label each value with its period, such as the weekday, so the accessible name reads in order.
4. Use sentence case and no final period on the name.

## Accessibility

- 1.1.1 Non-text content: the drawing has role `img` and a name that lists every value. Decorative mini bars are hidden from assistive technology when the number beside them says the same.
- 1.4.1 Use of color: the values are bar heights. The bar color carries no status.
- 1.4.11 Non-text contrast: the bars meet 3:1 against the surface in both modes, including the neutral of earlier bars.
- 1.4.4 Resize text and 1.4.10 Reflow: the size follows the text around it, 6em by 1.5em.
- 2.3.3 Animation from interactions: the bars do not animate.
- 4.1.2 Name, role, value: role `img` with a name.
- ARIA pattern: no APG pattern covers a bar series.

## Related items

- `sparkline`: a tiny line for a long trend.
- `percent-sparkline`: a tiny line for a percentage.
- `column-chart`: the same columns with axes and labels.
- `table`: holds mini bars in a cell.
