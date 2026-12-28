## When to use

- A chart on a dashboard or a chart page, where the reader needs the title, the conclusion, and the age of the data. Put it in a `card` there.
- A chart on a slide, in a report, or in a card that already exists. The layout has no frame of its own, so there is never a second one.
- Any chart that is shared as a unit, such as a chart with a Download CSV action.

## When not to use

- A chart inside the body text of a report: use a `figure` with a caption.
- A single number: use `stat-block` or `metric-card`.
- A table or a list: use `card`.

## Content rules

1. The title names the measure and does not repeat the period: "Daily service spend by account".
2. The takeaway states a conclusion with a figure: "Harbor Supply Company spend grew fastest and no account passed the $2,600 daily budget." It does not repeat the title.
3. The freshness line gives the date, the time, and the time zone: "Data as of October 30, 2026, 6:00 a.m. UTC".
4. The menu items are "Download CSV" and "View full screen". The trigger is named "Actions for {title}".
5. Sentence case, no final period on titles and eyebrows.

## Accessibility

- 1.3.1 Info and relationships: the layout is a group that is labelled by its title. The title is a heading with the level set by the page.
- 1.4.1 Use of color: the layout adds no color meaning. Chart rules apply to the chart.
- 2.4.6 Headings and labels: the title names the measure.
- 2.4.3 Focus order: the menu trigger comes before the chart, in reading order.
- 4.1.2 Name, role, value: the menu trigger has an accessible name that includes the title.
- ARIA pattern: Group for the layout. Menu Button for the actions menu.

## Related items

- `card`: the frame around it on a page.
- `line-chart`, `bar-chart`, `column-chart`, `horizontal-bar-chart`, `stacked-bar-chart`, `donut-chart`: the charts it holds.
- `dropdown-menu`: the actions menu.
- `legend`: the legend slot.
- `chart-with-table-fallback`: every chart has a text summary and a data table.
- `chart-page`: a page of charts, each in a card.
