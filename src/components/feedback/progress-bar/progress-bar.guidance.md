## When to use

- Show a task with a known number of steps, such as "Creating 4 of 6 resources".
- Show a percentage for an upload, an export, or a backup.
- Show that work is running when the length is not known, such as a permissions check.

## When not to use

- The user moves through the steps of a form: use `stepper`.
- The wait is under 1 second: show nothing.
- The wait is inside one button: use the loading state of `button`.
- The indicator sits in a small space with no label: use `spinner`.
- The page needs a gauge of a limit, such as budget used: use `meter` or `metric-card`.

## Content rules

1. Name the task with a gerund or a noun phrase: "Creating resources", "Uploading export".
2. Write the value as the unit the user cares about: "3 of 5 steps", "64%", "4 of 6 resources".
3. Do not write "Loading" or "Please wait". Name what is loading.
4. For a failed task, state the point of failure in the value text: "Failed at 62%".
5. Use sentence case and no final period.

## Accessibility

- 1.4.11 Non-text contrast: the fill meets 3:1 against the track in both modes.
- 1.4.1 Use of color: success and error add a check or cross icon with an accessible name ("Complete", "Failed"), and the value text states the result.
- 1.4.3 Contrast (minimum): the label and value text meet 4.5:1.
- 2.2.2 Pause, stop, hide: the indeterminate motion is part of an activity in progress. Under reduced motion it stops.
- 4.1.2 Name, role, value: role `progressbar`, an accessible name from the label, and the current value or no value.
- ARIA pattern: no APG pattern. WAI-ARIA defines the `progressbar` role.

## Related items

- `spinner`: progress with no label, in a small space.
- `stepper`: progress through the steps of a form.
- `status-pill`: the state of one item in a list.
- `toast`: announces that a task finished.
