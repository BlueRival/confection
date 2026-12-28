## When to use

- Show the refresh time under a dashboard or a card, such as "Updated 9:42 a.m. UTC, October 30, 2026".
- Show that data is stale or that a refresh failed.

## When not to use

- A message above a whole page about outdated data: use `freshness-banner`.
- A date inside prose: use plain text.
- An event time in a log: use plain text with ISO 8601.

## Content rules

1. Write the time, the time zone, and the date, in that order: "9:42 a.m. UTC, October 30, 2026".
2. The label is "Updated" for data that is refreshed on a schedule.
3. The note states the age or the failure: "Older than 24 hours" or "Last refresh failed".

## Accessibility

- 1.4.1 Use of color: stale and failed have a shape and a note in words.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- 1.3.1 Info and relationships: the `time` element holds a machine-readable `datetime`.
- ARIA pattern: none. Do not use `role="status"` or a live region unless the page updates the time without a reload.

## Related items

- `freshness-banner`: a message for a whole page.
- `status`: the state of a service or a request.
- `caption-text`: small text under a figure.
