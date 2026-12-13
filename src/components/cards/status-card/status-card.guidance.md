## When to use

- Show the health of several services side by side on a status page.
- Show the state of one workload with a short explanation and when it was last checked.

## When not to use

- The state is a single word inside a table row: use `status-pill`.
- The card reports an incident with updates: use `incident-communication`.
- The card shows one number: use `metric-card`.

## Content rules

1. The title is the service name, as users know it: "Storefront platform".
2. The pill word is one of: Operational, Degraded, Outage, Maintenance, Unknown.
3. The body states the impact on users, not the cause.
4. The freshness line says when the status was checked: "Checked 4 minutes ago". Include a `time` element.
5. Mark the status as stale when the last check is older than twice the refresh interval.

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading element. The `heading-level` setting (1 to 6, default 3) gives it the level that fits the page outline. The time is in a `time` element.
- 1.4.1 Use of color: the pill has a word and a shape for every state, and a stale status has an icon and a word.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 in both modes.
- 4.1.3 Status messages: when a page updates a status without a reload, announce a change to Degraded or Outage through a `role="status"` region.
- ARIA pattern: none.

## Related items

- `card`: the shell and parts.
- `status-pill`: the state indicator.
- `freshness-banner`: the freshness of a whole page.
- `icon`: the clock and warning icons.
