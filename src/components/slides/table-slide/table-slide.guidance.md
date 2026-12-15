## When to use

- Compare accounts or workloads on the same attributes, such as readiness for production cutover.
- Show exact values the audience needs to read.

## When not to use

- More than 6 rows: show the 6 that matter and place the full table in an `appendix-slide`.
- Options judged against criteria: use `comparison-slide`.
- A trend: use `chart-slide`.

## Content rules

1. The title states the point: "4 account workloads are ready for production cutover".
2. Example columns: Account; Workload; Environment; Critical findings; Status. Example row: "Harbor Supply Company", "Storefront portal", "Production", "0", "Ready".
3. Another example row: "Northgate Clinic", "Booking intake", "Production", "2", "Blocked". The status is a word with a shape.
4. Column headers are nouns in sentence case with the unit when there is one: "Spend (USD)".
5. The note names what to do with the table: "Resolve the 2 critical findings before the cutover on December 8, 2026."

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, header row, rows top to bottom and cells left to right, note, source line, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: the table has a real header row, with `scope` set on each header cell.
- 1.4.1 Use of color: a status cell carries a word and a shape.
- ARIA pattern: none.

## Related items

- `appendix-slide`: holds full tables.
- `comparison-slide`: options and criteria.
- `table`, `status-pill`, `numeric-cell`: the parts.
