## When to use

- Creating one record that belongs in a list, such as a budget alert, a service account, or a service project.
- Any list page with a primary "Create" or "Request" button.

## When not to use

- Creating a record that needs approval before it exists: end in a page of the request with a `timeline` of its stages, not in a list item.
- A long process with dependent steps: use `multi-step-form`.
- Adding a row to a table by editing in the table: use `inline-edit`.

## Content rules

1. The primary button names the thing to create, with a verb: "Create budget alert", "Request a project".
2. The modal heading or page title repeats the button: "Create budget alert".
3. The submit button repeats the verb and object. Never "Submit" or "OK".
4. Field labels are nouns. Hints state the format with an example: "Use lowercase letters, numbers, and hyphens. For example, storefront-prod."
5. The success message states the object and the result in the past tense: "Budget alert for storefront-prod created".
6. An error message states the problem and the fix: "Enter a threshold from 1 to 100 percent".
7. The "New" badge reads "New" and has the visually hidden text "created just now".
8. Do not use exclamation marks.

## Accessibility

- 1.3.1 Info and relationships: every field has a visible label above it, and required state is in the label text.
- 2.1.1 Keyboard: the whole flow works with the keyboard.
- 2.4.3 Focus order: focus moves to the first field when the form opens, to the error summary on a failed submit, and to the new row after success. Focus returns to the primary button when the user cancels.
- 3.3.1 Error identification: each failed field is named in text.
- 3.3.2 Labels or instructions: hints appear before the user types.
- 1.4.1 Use of color: the new row shows a "New" badge and a leading bar, in addition to the highlight.
- 4.1.3 Status messages: the toast and the status message for the new count are polite status messages. The failure banner is an alert.
- 1.3.1 Info and relationships: the title of the list and the title of the page form are headings at the level of `heading-level` (1 to 6, default 1). The count line is one level below it.
- ARIA pattern: Dialog (modal) for the modal variant.

## Related items

- `modal-dialog`, `form-field`, `text-input`, `select`, `form`: the form.
- `data-table`: the list.
- `toast`: the success message.
- `badge`: the "New" mark.
- `timeline`: the stages of a creation that needs a decision first.
- `multi-step-form`: creation that needs several steps.
- `empty-state`: the list before the first item.
