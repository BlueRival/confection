## When to use

- The user submits a form and one or more answers fail validation.
- A form has more than one field, so the user needs a list of what to fix and a quick way to reach each field.

## When not to use

- The page shows a problem that is not about a field: use `error-callout`.
- The form has one field: show the `inline-validation-message` on the field and move focus to it.
- Validation runs while the user types: show only the inline message. Show the summary after a submit.
- A message reports success or progress: use `toast` or `callout`.

## Content rules

1. The heading is "There is a problem" unless a more specific heading helps the user.
2. Each message names the field and the problem, and states the fix: "Enter a project name". Do not write "Invalid input".
3. Use the same message here and on the field.
4. Do not repeat the heading as the first line of the list.
5. Do not put long text or instructions in the summary. It lists what to fix and links to it.

## Accessibility

- 3.3.1 Error identification: every error is named in text and links to its field.
- 3.3.3 Error suggestion: each message states the fix.
- 1.4.1 Use of color: the icon, the heading, and the underlined links carry the meaning in addition to color.
- 1.4.3 Contrast: the heading and links in `color.status.error.text` meet 4.5:1 on `color.status.error.background`.
- 2.4.3 Focus order: focus goes to the summary, then Tab goes through the links, then to the form.
- 2.4.7 Focus visible: the box and every link show the focus ring.
- 4.1.3 Status messages: `role="alert"` announces the summary when it appears.
- ARIA pattern: Alert of WAI-ARIA Authoring Practices, with focus moved to the box as GOV.UK does.

## Related items

- `form-field`, `inline-validation-message`: the message on each field. The summary repeats these messages.
- `text-input`, `textarea`, `select`, `checkbox`, `radio-group`, `switch`: the fields the links point to.
- `error-callout`: a problem that is not about a field.
