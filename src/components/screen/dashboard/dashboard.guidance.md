## When to use

- An overview of a service, an account, or a program for a month, a quarter, or a year, such as "Company-wide service overview, October 2026".
- A screen where the reader compares 4 to 8 measures and then follows 1 link to act on the one that matters.
- An executive or program manager view that is read more often than it is edited.

## When not to use

- A single record: use `detail-page`.
- A long list that the reader scans and filters: use `list-page`.
- A screen to edit settings: use `settings-screen`.
- Exploratory analysis with many chart types: build a report in the analytics tool and link to it.

## Content rules

1. The `h1` names the subject and the period: "Company-wide service overview, October 2026".
2. Each card has 1 message. The message states a conclusion with a figure: "Northgate Clinic is $4,750 over its October budget." It never repeats the card title.
3. Every card has a freshness line with the date, the time, the time zone, and the source.
4. A key figure shows its change from the period before, with the direction in text and a sentiment: a rise in findings is shown as negative, and a fall in spend is shown as positive.
5. A dashboard has at most 8 cards. The first row holds the most important cards.
6. Dates are in the form "October 30, 2026". Currency shows whole dollars, and large figures use K and M with 1 unit per figure on the same screen.

## Accessibility

- 1.3.1 Info and relationships: each card is an `article` labelled by its `h2`. The heading order is `h1`, then `h2` for every card.
- 1.3.1 Info and relationships: the heading level of the title is `heading-level` of `cf-dashboard`, and the level of a card title is `heading-level` of its `cf-dashboard-card`. The link of a card has hidden text that names the card.
- 1.4.1 Use of color: every status has text. A `status-pill` shows words, and a key figure shows its direction in text.
- 1.1.1 Non-text content: a trend line has a text alternative that gives its start, end, and direction.
- 4.1.3 Status messages: a period change is announced in the polite status region.
- 1.4.10 Reflow: cards stack to 1 column at 320 CSS pixels. Tables scroll inside their own region.
- ARIA pattern: None.

## Related items

- `app-shell`: the frame around the dashboard.
- `metric-strip`, `stat-block`, `metric-card`: the key figures.
- `data-table`, `progress-bar`, `status-pill`, `key-value-list`: the card bodies.
- `period-selection`: the rules for the period control.
- `list-page`: for a long list.
