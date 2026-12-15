## When to use

- A service has many users and parts, and users need 1 place to check whether it works.
- The service runs a status check on a schedule and publishes the result.
- Users need to find out about incidents and maintenance without signing in.

## When not to use

- A single notice about one incident: use `incident-communication`.
- A dashboard of figures for staff: use a dashboard layout.
- A message on one page: use `alert-banner`.

## Content rules

1. The overall statement is plain: "All systems are operational", "Some services are degraded", "Some services are down", "Planned maintenance is in progress".
2. Service names follow the names users know: "Project requests", "Cloud Run hosting", "Cloud VPN". Do not use internal names.
3. Each service has 1 sentence that says what it does for users: "Create and manage service projects."
4. The status words are Operational, Degraded, Outage, Maintenance.
5. Times use 24-hour time with the time zone: "14:30 UTC". The history uses ISO dates: "2026-10-29".
6. State the period of the history in the table caption: "Past 90 days, August 2, 2026 to October 30, 2026".
7. "No active incidents" and "No planned maintenance" state the fact in 1 sentence each.
8. Do not use marketing language such as "99.99% reliability promise". State the measured uptime.

## Accessibility

- 1.3.1 Info and relationships: the services are a list, the history is a table with a caption and header cells, and each section has a heading.
- 1.4.1 Use of color: each status has a word and a shape.
- 4.1.3 Status messages: updates while the page is open use the polite status region.
- 2.4.6 Headings and labels: the page has 1 `h1`, and each section an `h2`.
- 1.3.1 Info and relationships: the title is a real heading. The `heading-level` setting (1 to 6, default 1) gives it the level that fits the page outline. The overall statement and the sections are one level below it, and the notice titles are two levels below it.
- 1.4.10 Reflow: no horizontal scrolling at 320 CSS pixels. The table stacks on compact.
- 2.2.1 Timing adjustable: the automatic refresh does not move focus or interrupt reading.
- ARIA pattern: None.

## Related items

- `incident-communication`: the entries that active incidents link to.
- `status-pill`, `table`, `numeric-cell`, `callout`: the elements.
- `app-header`, `app-footer`: the portal frame.
