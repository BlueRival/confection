## When to use

- Show what happened to one thing, and when: a request, an order, a case, or an outage.
- Show events that have happened together with the next ones that are planned.

## When not to use

- The reader has to do the steps: use `process-list`.
- The reader is moving through the steps now: use `stepper`.
- The events have a start and an end, and the length matters: use `gantt-chart` or `roadmap-chart`.
- The reader compares or sorts many events: use `data-table`.

## Content rules

1. Say what happened in the heading: "Request approved". The mark on the line only repeats it.
2. Keep one order for the whole list. Put the newest event first when the reader wants the current state, and the oldest first when the reader wants the story.
3. Write every time in the same form. Give the time of day only when the events are on one day, and then name the day in the heading above the list.
4. Give the `datetime` of each event as well as the text of its time.
5. Keep the detail to 1 or 2 sentences, and link to the rest.
6. Show about 10 events. Link to a page with all of them when there are more.
7. Use the success, warning, and error marks for the events that matter. A list where every event has one says nothing.
8. Use `orientation="horizontal"` for a few events with short text, such as the milestones of a year. Use the vertical line for a history that grows.
9. Use `alternate` on a wide page where the timeline stands alone. A reader scans a long list faster when all the text is on one side.

## Accessibility

- 1.3.1 Info and relationships: the markup is an `ol`, and `role="list"` keeps the list semantics when the list style is removed. Each title is a real heading. The `heading-level` setting (1 to 6, default 3) gives it the level that fits the page outline. Each time is a `time` element.
- 1.3.2 Meaningful sequence: the time comes before the heading, and the events keep their order, in every direction and at every width. With `alternate`, only the place on the screen changes.
- 1.4.1 Use of color: each kind of event has its own shape, and the heading names the event. The marks are hidden from screen readers.
- 1.4.3 Contrast (minimum): the time, title, and detail meet 4.5:1 in both modes.
- 1.4.10 Reflow: where the list is narrower than 600 px, every timeline is vertical, with the time above the heading. A horizontal line goes on in a new row when its events do not fit in one.
- ARIA pattern: none.

## Related items

- `process-list`: the steps of a task, in order.
- `stepper`: where the reader is in a task.
- `incident-communication`: the updates about one outage.
- `detail-panel`: a panel that lists the history of one item.
