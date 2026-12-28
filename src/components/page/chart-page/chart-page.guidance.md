## When to use

- A page where the reader compares 3 to 8 charts of the same subject, such as service spend and findings for the accounts the reader can see.
- A page where one set of filters, a period and an account, applies to every chart.

## When not to use

- A page that leads with key figures and a few tables: use `dashboard`.
- A page for one chart that the reader explores in depth: use a single `chart-layout` in a `card` on a detail page.
- A page with a different filter for each chart. If a chart needs its own range, put it on its own page.
- A long list that the reader scans and filters: use `list-page`.

## Content rules

1. The `h1` names the subject: "Service spend and findings". The period is in the statement, not the `h1`.
2. The statement uses full month names and 4-digit years, and names the scope: "October 1 to October 30, 2026, all accounts".
3. Each card has 1 takeaway that states a conclusion with a figure. It does not repeat the title.
4. Every card has a freshness line with the date, the time, the time zone, and the source.
5. A page has at most 8 cards. The first row holds the most important cards.
6. Use the same series color for the same account in every chart on the page.
7. Dates are in the form "October 30, 2026". Currency shows whole dollars.

## Accessibility

- 1.3.1 Info and relationships: the filters are in a `form` labelled "Filters". Each chart is a group that is labelled by its heading. The heading order is `h1`, then `h2` for the statement, then `h3` for each card.
- 1.3.1 Info and relationships: the title is `heading-level` of `cf-chart-page` and the statement is one level below it. The default is `h1` and `h2`.
- 1.4.1 Use of color: every chart names its series in a legend, a label, or the table.
- 1.4.10 Reflow: cards stack in 1 column at 320 CSS pixels. Tables scroll inside their own region.
- 2.1.1 Keyboard: every filter, menu, and chart value works with the keyboard alone.
- 2.4.6 Headings and labels: the statement and each title name what follows.
- 4.1.3 Status messages: a filter change is announced in the polite status region and not on first load.
- ARIA pattern: None for the page. Menu Button for each actions menu.

## Related items

- `card`: the frame of each chart in the grid.
- `chart-layout`: the title, takeaway, and freshness line of each chart.
- `line-chart`, `bar-chart`, `horizontal-bar-chart`, `stacked-bar-chart`, `donut-chart`, `column-chart`: the charts.
- `date-range-picker`: the period filter.
- `filter-bar`: the rules for other filters.
- `chart-with-table-fallback`: the rules for every chart.
- `dashboard`: a page that leads with key figures.
- `app-shell`: the frame around the page.
