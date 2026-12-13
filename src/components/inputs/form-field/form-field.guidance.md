## When to use

- Every question in a form. Every input component renders a form field around its control.
- Build a field around a native control: put the control between the tags.
- Group a set of checkboxes or radios under one question, with the `group` attribute. The label is then the question.

## When not to use

- The control is a search box in a header: use `search-input`, whose label is hidden.
- The content is read-only data: use `key-value-list`.

## Content rules

1. The label is a noun phrase or a question in sentence case with no colon: "Project name", "Does the project hold personal data?".
2. The hint is 1 or 2 short sentences and ends with a period.
3. Mark optional fields with "(optional)". Do not use an asterisk for required fields.

## Accessibility

- 1.3.1 Info and relationships: the label is programmatically joined to the control. A reference by id cannot cross a shadow root, so the tag sets `aria-label` (the label), `aria-description` (the hint, then the error), and `aria-invalid` (with an error) on the native control. A control that has its own label, or its own value for one of these, keeps it. A click on the label moves focus to the control. With `group`, the field is a group named by the label (`aria-labelledby`) and described by the hint and error (`aria-describedby`).
- 3.3.2 Labels or instructions: every field has a visible label.
- 1.4.1 Use of color: the error state adds the message text and an icon to the red bar.
- ARIA pattern: none for one control. A set of controls uses `role="group"`.

## Related items

- `text-input`, `textarea`, `select`, `checkbox`, `radio-group`, `switch`: the controls a form field holds.
- `inline-validation-message`: the error part.
- `error-summary`: lists every field error at the top of the form.
