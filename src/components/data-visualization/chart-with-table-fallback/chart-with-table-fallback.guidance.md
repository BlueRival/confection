## When to use

- A chart that is a picture, such as an image from a report.
- A chart that another chart library draws.

### With a chart of the library

There is nothing to add. Set `summary` to the sentence. The chart makes the table, behind the line "Show the data as a table", and writes its values in the
`format` of the chart. `category-label` and `value-label` name its columns. Hide it with `hide-table` only when the page shows the same values in a table beside the chart.

### With a chart from elsewhere

1. Put the picture or the drawing in `cf-chart-with-table-fallback__chart`. Give it a text alternative that names the chart.
2. Write what the data shows in `cf-chart-with-table-fallback__summary`.
3. Put the numbers in a table inside `cf-chart-with-table-fallback__table`, in the `details` element of the sample.
4. When the chart can take the pointer, give it a tooltip with `chart-tooltip`.

## When not to use

- A chart of the library. It already has the sentence, as its `summary` setting, and the table, which it makes from its data.
- A sparkline that sits beside the number it shows. It is decorative, and the number is the text alternative.
- A chart that is only decoration and states no data. Remove it.

## Content rules

1. The summary states a finding: "Ridgeline Outfitters spent the most in October 2026, $73,910." It does not describe the chart type.
2. The toggle says "Show the data as a table". It does not change when the table is open.
3. The table caption is the name of the chart.
4. Column headers name the measure and the unit: "Spend, October 2026".
5. A value with no data shows "No data".
6. Write numbers in full in the table: $73,910, also where the chart shows $74K.
7. Dates in a table are written in full: "October 12, 2026".

## Accessibility

- 1.1.1 Non-text content: the summary and the table are the text alternative of the chart.
- 1.3.1 Info and relationships: the table uses `th` with `scope` for column and row headers, and a `caption`.
- 1.4.1 Use of color: each series has a name that is not its color.
- 2.1.1 Keyboard: the toggle works with the keyboard alone.
- 2.4.7 Focus visible: the toggle shows the focus ring.
- 1.4.10 Reflow: the table scrolls inside its own region at 320 CSS pixels.
- ARIA pattern: None. The toggle is a native `details` element.

## Related items

- `bar-chart`, `line-chart`, `scatter-plot`: three of the charts that have both built in.
- `chart-tooltip`: the value of one mark, for a chart that you draw yourself.
- `table`, `data-table`: a table that is the content of a page, and not the text alternative of a chart.
- `chart-layout`: the title, takeaway, legend, and freshness line around a chart.
