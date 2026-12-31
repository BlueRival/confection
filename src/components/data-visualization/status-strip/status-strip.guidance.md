## When to use

- The history of a service on a status page: the last 90 days, a year, or one day in detail.
- Any period in which something was in one of a few states, and was fine most of the time.

### Give it the period and only what went wrong

Set `start` and `end`, and give `data` one entry for each range that was not operational. Every minute that no range names is operational.

```js
strip.start = '2026-01-01';
strip.end = '2026-12-31';
strip.data = [{ start: '2026-09-08T02:10Z', end: '2026-09-08T04:25Z', status: 'outage', note: 'Regional network fault.' }];
```

- A time is exact to the minute. A day without a time is the whole day, also as an end.
- A range without an `end` still goes on.
- A time without a zone is in UTC, and the strip shows every time in UTC.

### Choose how much time a block stands for

`step` is `year`, `month`, `week`, `day`, `hour` or `minute`. The data stays the same. `finest` lets a person open a block: with `minute`, a day opens into its
hours, and an hour into its minutes. The event `cf-open` tells the page which period is open.

### Choose the statuses

There are five: `operational`, `degraded`, `partial` for a partial outage, `outage` and `maintenance`. List the ones that you use in `statuses`. The legend shows
these, and a range with another status is left out. `nodata` marks a time without a measurement, and can always be used. A block that several ranges touch
shows the worst of them. `palette` changes the colors.

### Show several services on one page

Use one strip for each service, each under its own heading. Show the legend once, with `legend-only`, and give each strip `hide-legend`. With
`hide-table` as well, list what happened in words below the strips.

### What the blocks look like

A block says its status by its shape as well as its color, so that people who do not see the colors can read it. A block of full height is operational. The
shorter the block, the worse the status. A block in the middle of its room is planned maintenance, which is no fault.

## When not to use

- A measured value for each day: use `chart`.
- The status of the service right now: use `status`.
- Parts of a whole: use `proportion-bar`.
- Several services in one strip: use one status strip for each service, each with its own heading.

## Content rules

1. The `label` names the service and the period: "Application platform, status for the last 90 days".
2. The `summary` says what the reader should know: "The platform had one outage in 2026, for 2 hours and 15 minutes on September 8."
3. A `note` says what happened, in a few words: "Regional network fault." It does not repeat the time, which the strip writes.
4. Do not leave out an outage by leaving its status out of `statuses`. Leave out only a status that the service never has.

## Accessibility

- 1.1.1 Non-text content: the strip is `aria-hidden`. The `summary` states the finding, and the data table holds every range with its start, end, status and note.
- 1.3.1 Info and relationships: the chart is a `figure`. The strip is a labelled group that is described by the summary.
- 1.4.1 Use of color: the height and the place of a block and the legend text carry the status as well as the color.
- 1.4.11 Non-text contrast: each status color has at least 3:1 contrast with the surface in both modes.
- 2.1.1 Keyboard: the arrow keys read every block, and Enter opens it.
- 2.4.3 Focus order: when a period opens, the focus goes to the strip.
- 2.4.7 Focus visible: the strip shows the focus ring.
- 2.5.8 Target size (minimum): a block can be smaller than 24 px. The keyboard opens the same blocks, and the table holds all their ranges.
- 4.1.3 Status messages: the live region announces each reading, such as "September 8, 2026: Outage. 2:10 a.m. to 4:25 a.m. UTC. Regional network fault".
- ARIA pattern: None. The strip is a `group` with a name, and the live region announces readings.

## Related items

- `status`: the status right now.
- `proportion-bar`: parts of a whole in one bar.
- `empty-state`: the display when there is no history.
- `legend`: the key that it draws.
