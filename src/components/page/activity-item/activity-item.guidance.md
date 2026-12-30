## When to use

- One entry in the history of a record, inside a `detail-panel`: who did what, and when.
- A change, a decision, or an event that the reader may need to trace later.

## When not to use

- A notice the reader must act on now: use `alert-banner`.
- A step of a process that has not happened yet: use a `timeline` event with the status `upcoming`, or the steps of `multi-step-form`.
- A list of records: use `list-page` or a `table`.

## Content rules

1. The text says who did what in 1 sentence: "Elena Ruiz changed the monthly budget from $55,000 to $60,000."
2. The `time` is the date and the time with its time zone: "October 28, 2026, 3:15 PM UTC".
3. The newest entry comes first.
4. The entry names the people and the values. It never says only "Updated".

## Accessibility

- 1.3.1 Info and relationships: the `detail-panel` draws the entries as the items of an ordered list, and the time of each entry in a `time` element.
- 1.3.2 Meaningful sequence: the reading order is the time, then the text, entry by entry from newest to oldest.
- 1.4.1 Use of color: the text states the change in words. Color never carries it alone.

## Related items

- `detail-panel`: the panel that holds and draws the entries.
- `detail-page`: the page of the record.
- `timeline`: the history of a request that is approved in steps.
