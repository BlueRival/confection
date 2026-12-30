## When to use

- Show a task with a known number of steps, such as "Creating 4 of 6 resources".
- Show a percentage for an upload, an export, or a backup.
- Show that work is running when the length is not known, such as a permissions check.
- Show an amount used against its limit, such as budget, quota, storage, or capacity: set `measure`.

## When not to use

- The user moves through the steps of a form: use `stepper`.
- The wait is under 1 second: show nothing.
- The wait is inside one button: use the loading state of `button`.
- The indicator sits in a small space with no label: use `spinner`.
- A share of a whole across several parts: use `proportion-bar`.
- Items compared with each other: use `ranked-bar-list`.
- Several measures in rows, each with a target: use `progress-chart`.
- A value with no limit: use `stat-block`.

## Content rules

1. Name the task with a gerund or a noun phrase: "Creating resources", "Uploading export".
2. Write the value as the unit the user cares about: "3 of 5 steps", "64%", "4 of 6 resources".
3. Do not write "Loading" or "Please wait". Name what is loading.
4. For a failed task, state the point of failure in the value text: "Failed at 62%".
5. Use sentence case and no final period.
6. For a measure, the label names what is measured: "Monthly budget", "Storage used". The value text states the used amount and the limit: "$412K of $500K".
7. The status names the state and the threshold: "Over 80 percent of budget". It does not say "Warning" alone.
8. Use the same thresholds for the same measure in every product. The page sets `variant` from them.

## Accessibility

- 1.4.11 Non-text contrast: the fill meets 3:1 against the track in both modes.
- 1.4.1 Use of color: for a task, success and error add a check or cross icon with an accessible name ("Complete", "Failed"), and the value text states the result. For a measure, a warning and an error have a shape and words in `status`.
- 1.4.3 Contrast (minimum): the label and value text meet 4.5:1.
- 2.2.2 Pause, stop, hide: the indeterminate motion is part of an activity in progress. Under reduced motion it stops.
- 4.1.2 Name, role, value: role `progressbar`, an accessible name from the label, and the current value or no value. With `measure` the role is `meter`, because the amount does not advance toward an end.
- In forced colors mode the track has an outline and the fill uses the highlight color.
- ARIA pattern: no APG pattern for progress; the APG meter pattern for a measure.

## Related items

- `spinner`: progress with no label, in a small space.
- `stepper`: progress through the steps of a form.
- `status`: the state of one item in a list.
- `toast`: announces that a task finished.
- `progress-chart`: several measures in rows, each with a target.
- `ranked-bar-list`: bars that compare items.
