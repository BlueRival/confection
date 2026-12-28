## When to use

- An answer in a form fails a check after the user submits or leaves the step.
- Confirm that an answer passed a check the user is waiting on, such as "This project name is available". Use the success variant.

## When not to use

- The problem concerns the whole form or the page: use `form` or `alert-banner`.
- The text helps before the user answers: use the `hint` part of `form-field`.

## Content rules

1. State the problem and the fix in one sentence with no final period: "Enter a project name that uses only lowercase letters, numbers, and hyphens". The sentence is the content between the tags.
2. Start with a verb when the user must act: "Enter", "Select", "Choose".
3. Use the same words in the field message and in the list of problems at the top of the form.
4. Do not blame the user: never "Invalid input" or "You entered".

## Accessibility

- 3.3.1 Error identification: the message names the field's problem in text.
- 3.3.3 Error suggestion: the message states the fix.
- 1.4.1 Use of color: an icon and the hidden "Error:" prefix carry the type.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 on the surface in both modes.
- The control joins the message with `aria-describedby` and sets `aria-invalid="true"`. The `id` of the control's message is on the `cf-inline-validation-message` tag.
- ARIA pattern: None. Do not add `role="alert"`: the list of problems of the `form` announces them after submit.

## Related items

- `form-field`: holds the message as its `error` part.
- `form`: lists every message at the top.
- `text-input`, `select`, `checkbox`, `radio-group`: controls that show the message.
