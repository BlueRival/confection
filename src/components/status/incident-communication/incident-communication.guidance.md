## When to use

- A service is degraded or down and users are affected.
- A fix is in progress and users need to know the impact and the next update time.
- An incident has ended and users need to know what happened and that it is over.

## When not to use

- One region of a page failed to load for one user: use `empty-state` with `kind="error"`.
- The data on a page is late: use `freshness-banner`.
- A company emergency: use the emergency variant of `alert-banner`, and still publish a status entry.
- A security incident under investigation: follow the Example Company security incident process. Publish only what the process approves. Never publish details of an open security incident through this component.

## Content rules

1. The title states what users see, not the cause: "Project requests are failing". Never "Elevated error rate".
2. Use plain language. Name the service the way users do: "Example Company Services portal", not an internal system name.
3. Every time has a date when it is not today, and always has the time zone: "14:30 UTC". Use 24-hour time.
4. The action block says what to do now: "Wait to submit project requests. Requests you already submitted are safe." Say "No action is needed" when that is true.
5. State the impact before the cause: "You cannot create or change projects. Running workloads are not affected."
6. State the next update time as a time: "Next update by 15:30 UTC". Never "soon" or "shortly".
7. Do not speculate about the cause, and do not blame a vendor, a team, or a person.
8. Do not say "we apologize for the inconvenience". Say what happened and what users can do.
9. The resolved update says "Resolved at 16:05 UTC" and what users should check.

## Accessibility

- 1.4.1 Use of color: each stage has a word, and each service status has a shape and a word.
- 4.1.3 Status messages: a banner that appears after load uses role `alert`. Each new update on an open entry is announced once through the polite status region.
- 1.3.1 Info and relationships: the updates are an ordered list. Each time is a `time` element with `datetime`.
- 2.4.6 Headings and labels: the entry title is a real heading element. The `heading-level` setting (1 to 6, default 2) gives it the level that fits the page outline. The headings of the sections inside the entry (what to do now, the updates, the affected services) are one level below it.
- 3.1.5 Reading level: the text is written at lower secondary reading level.
- ARIA pattern: Alert (WAI-ARIA Authoring Practices), for a banner that appears after load.

## Related items

- `alert-banner`: the banner on affected services.
- `status-pill`: the stage and service status words.
- `status-page`: where the entry lives.
- `error-page`: a 503 page can link to the entry.
- `freshness-banner`: data is late because of the incident.
