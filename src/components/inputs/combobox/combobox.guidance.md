## When to use

- The answer is one of 7 or more options, and users know part of the name: an account, a project, a region.
- The list is long, or lives on a server and loads as the user types.
- Options have a name that users recognize better by typing than by scrolling.
- Most answers are on a known list and a new one is also fine, such as a job title or a city: set `allow-custom`.
- The search of a whole site suggests pages while a person types: set `allow-custom` and `auto-highlight="false"` in a search form, so Enter sends the typed text. The example "Site search" shows it.
- A person finds a command by a few letters: put the combobox in a `modal-dialog`. The example "Command palette" shows it.

## When not to use

- The answer is one of fewer than 7 options: use `radio-group`. Up to about 15 options with no search: use `select`.
- The answer can be several options: use `multiselect`.
- The answer is free text with no list to suggest from: use `text-input`.
- The answer is a time of day: use `time-picker`.
- The field only narrows a list or a table on the page, with no suggestions: use `search-input`.

## Content rules

1. The label names the answer in sentence case with no colon: "Account", "Service project".
2. The hint says what to type: "Start typing the name of the account."
3. Option names are the full names, with the short name or owner in the hint line.
4. The no-results message says what happened and what to do: "No projects match. Check the spelling or search by account."
5. The loading message is "Loading results".
6. The failure message says what happened and what to do: "Results could not be loaded. Try again."
7. The error states the fix: "Choose an account from the list".
8. With `allow-custom`, the hint says that a new answer is fine: "Choose a team or type a new one."
9. Do not use placeholder text for instructions. It disappears when the user types.

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`. Groups are `role="group"`.
- 1.4.1 Use of color: the chosen option has a check. The active option has the focus ring.
- 2.1.1 Keyboard: typing narrows the list. Arrow Down and Arrow Up open the list and move through the options. Enter chooses the active option. Escape closes the open list, and clears the field when the list is closed. The clear button does the same for a pointer or touch, and is named after the field: "Clear Team".
- 2.4.7 Focus visible: the input keeps focus, and the active option shows the focus ring.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.
- 4.1.2 Name, role, value: the input has `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-autocomplete="list"`, and `aria-activedescendant`. The list has `role="listbox"` and each option `role="option"` with `aria-selected`.
- 4.1.3 Status messages: the result count and the no-results message are announced politely.
- ARIA pattern: Editable Combobox With List Autocomplete of the WAI-ARIA Authoring Practices.

## Related items

- `multiselect`: a combobox that chooses several options.
- `select`: the native list for a short set.
- `time-picker`: a combobox for times of day.
- `form-field`, `text-input`: the label, hint, error, and field.
- `empty-state`: with `kind="no-results"`, the larger message for an empty list of records.
