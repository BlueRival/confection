## When to use

- A dashboard shows the live state of one service, such as Cloud Run or Cloud VPN, and the state can change while the page is open.
- A header or card shows one state next to a name, such as "Cloud SQL: Operational".
- A page needs the same status word to be announced when a refresh changes it.

## When not to use

- A label in a table or list for a finished item, such as an approval state: use `status-pill`.
- A count or a measure: use `stat-block` or `metric-strip`.
- A message that explains a problem: use `inline-message`, `callout`, or `alert-banner`.
- Work in progress with no known state: use `spinner`.

## Content rules

1. Use the 5 words Operational, Degraded, Outage, Maintenance, and Unknown. Do not invent others.
2. Use one word for the status, in sentence case, with no final period.
3. Put the service name in `name`, so the indicator reads "Cloud SQL: Operational".
4. The detail gives a time with a time zone: "Checked 10:42 AM UTC".
5. Do not use the word "Unknown" for a state you could check. Use it when the check did not return a result.

## Accessibility

- 1.4.1 Use of color: each status has its own glyph shape and its own word.
- 1.4.11 Non-text contrast: each glyph meets 3:1 on the page surface in both modes.
- 4.1.3 Status messages: a change after the first render is announced through a `role="status"` region. The first render is silent.
- 1.3.1 Info and relationships: the glyph is decoration and is hidden from assistive technology. The word gives the state.
- 2.3.3 Animation from interactions: the pulse is removed under reduced motion.
- 2.2.2 Pause, stop, hide: the pulse plays once and then stops.
- ARIA pattern: the `status` role (WAI-ARIA Authoring Practices).

## Related items

- `status-pill`: a rounded label for a state in a table or list.
- `incident-communication`: the timeline for an incident.
- `inline-message`: a short message with an icon.
- `icon`: sizes the glyph.
