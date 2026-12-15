## When to use

- One section of a record on a `detail-page`: its facts, its progress, a related table, or its history.
- A group of facts that the reader takes in together, under one title.

## When not to use

- A summary that links to its own page: use a card.
- The whole record: use `detail-page`, which holds the panels.
- A side region next to a list: use `list-and-detail` or `split-panel-screen`.

## Content rules

1. The title is a noun in sentence case that names the section: "Budget", "Recent activity".
2. A link beside the title goes to the full view and names it: "View all activity".
3. Facts go in a `key-value-list`. History goes in `activity-item` entries, newest first.
4. A panel holds 1 kind of information. Split mixed content into 2 panels.

## Accessibility

- 1.3.1 Info and relationships: the panel is a `section` labelled by its title. The title is a heading at the level of `heading-level` (1 to 6, default 2).
- 1.3.1 Info and relationships: the history is an ordered list, and each time is a `time` element.
- 2.4.6 Headings and labels: the title names what the panel holds, and the link text names where it goes.
- 1.4.10 Reflow: the panel fits a width of 320 CSS pixels with no sideways scrolling.

## Related items

- `detail-page`: the page that holds the panels.
- `activity-item`: one entry of the history.
- `key-value-list`, `progress-bar`, `table`: the content of a panel.
- `tabs`: the tabs that group the panels.
