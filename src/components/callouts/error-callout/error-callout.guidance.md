## When to use

- Report that a form was not submitted because fields need correction, and link to each field.
- Report that a step failed, such as a payment that was declined or a file that did not upload.
- Report that the reader cannot continue until something changes, such as an expired session.

## When not to use

- The problem may happen later: use `warning-callout`.
- The message is a note: use `callout`.
- A single field has an error: use the error message of `form-field`.
- The message applies to the whole site, such as an outage: use `alert-banner`.

## Content rules

1. The title is required. For a form it reads "There is a problem". For other failures it names the failure: "Payment was declined".
2. Each list item names the field and the fix, matching the message at the field: "Enter your 9-digit order number".
3. List the errors in the same order as the fields on the page.
4. The body states what to do next. Do not blame the reader and do not use "invalid" alone.

## Accessibility

- 1.4.1 Use of color: the error icon shape and the title text give the meaning. The red color adds to them.
- 1.4.3 Contrast (minimum): the title, body, and links meet 4.5:1 on `color.status.error.background` in both modes.
- 3.3.1 Error identification: the list names each field with an error and describes the error in text.
- 3.3.3 Error suggestion: each item states how to fix the error.
- 2.4.3 Focus order: the error callout comes before the form in the source order, and focus moves to it after submit.
- 4.1.3 Status messages: use `role="alert"` only when the error callout appears after a user action, such as a failed submit. An error callout on the page at load has `role="note"`.
- ARIA pattern: `role="alert"` after a user action, otherwise `role="note"`. Use `aria-labelledby` that points at the title. The `live` attribute sets the alert role.

## Related items

- `callout`: the base structure.
- `warning-callout`: a callout for a risk.
- `error-summary`: the page-level summary of form errors, which this callout can implement.
- `form-field`: the field and its message.
- `icon`: sizes the error icon.
