## When to use

- A form has answers that must be there, or that must have a certain form, such as an email address or a date after another date.
- Some questions only make sense after a certain answer, such as a phone number for people who want a call.
- An answer has to be checked by a server before the form is sent, such as a user name.

## When not to use

- A search box or the filters of a list: they have nothing to fix. Use `search-input` or `filter-bar`.
- The page is one long flow with a review at the end: use `multi-step-form`. In a step, put this element around a `form` with the fields of the step.
- Fields stand beside each other: put a `form-layout` between the tags of this element.

## Content rules

1. A message says how to fix the answer: "Email address: enter an email address, such as name@example.com". The standard messages do. Write `message` for a `pattern`, because only you know what it stands for.
2. A `check` gives one sentence that says what to do: "This name is taken. Choose another one."
3. Mark the few questions that may stay empty with `optional` on the field. Do not mark the others.
4. Give each field a label. The messages and the list of problems use it.
5. Show a question right after the answer that brings it up, never above it.
6. Name the button for what it does: "Create the account", not "Submit".

## Accessibility

- 3.3.1 Error identification: every problem is named in text at its field and in the list at the top, where it links to the field.
- 3.3.3 Error suggestion: each message states the fix.
- 2.4.3 Focus order: after a failed submit the focus goes to the list, then Tab goes through its links and on to the fields.
- 4.1.3 Status messages: the list has `role="alert"`. While a server is asked, a status line says "Checking your answers".
- 3.2.2 On input: an answer can show or hide the fields after it. The focus never moves.
- 1.3.1 Info and relationships: a native field with a problem gets `aria-invalid`, and `aria-describedby` with the message.
- ARIA pattern: Alert of the WAI-ARIA Authoring Practices, with the focus moved to the box.

## Related items

- `form-layout`: fields in columns.
- `form-page`: the page around a form.
- `multi-step-form`: a form in steps. Its Continue button checks the form of the step.
- `address-entry`: an address, which checks itself and lists its problems with those of the form.
- `form-field`: a label, a hint and a message for a native field.
