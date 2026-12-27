## When to use

- A page shows figures that a scheduled job refreshes, such as spending, findings counts, or service health.
- Users decide or report from the figures and must know how old they are.
- A refresh job failed or is late, and the figures on the page are older than the expected interval.

## When not to use

- The data is live and updates on every view: do not show a banner.
- The page is a report with a fixed date range: state the period in the page title.
- The whole service is down: use `incident-communication`.

## Content rules

1. Fresh text: "Data as of October 30, 2026, 6:00 a.m. UTC. Updates every hour." Use the month name, day, year, time with a.m. or p.m., and the time zone.
2. Stale text: "Data as of October 30, 2026, 6:00 a.m. UTC. The hourly update is late." Name the interval that is late.
3. The detail says what the user should do: "Figures may not match the console. Refresh now, or check service status."
4. The element for the time is a `time` element with a machine-readable `datetime` in ISO 8601 form.
5. Name the interval in words: "Updates every hour", "Updates every day at 6:00 a.m. UTC", "Updates every 15 minutes".
6. Do not use "real time" or "live" unless the data updates on every view.
7. Do not blame a system or a person. State what is late.

## Accessibility

- 1.4.1 Use of color: the clock and warning icons, and the words "late", say what the state is. Color is not the only cue.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 on both surfaces in both modes.
- 4.1.3 Status messages: role `status` for a banner present at load, a polite announcement when it changes.
- 1.3.1 Info and relationships: the time is a `time` element.
- 2.5.8 Target size (minimum): the action is at least 32 px high.
- ARIA pattern: None.

## Related items

- `alert-banner`: for page-wide messages that are not about data age.
- `incident-communication`: the status entry when a refresh job is down.
- `metric-strip`, `data-table`, `metric-card`: the data the banner describes.
