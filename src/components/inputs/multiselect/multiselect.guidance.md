## When to use

- The answer is any number of options from a list of 7 or more: accounts, projects, roles, environments.
- Users need to see everything they chose at once, and remove one option without opening the list.
- The list is long, or lives on a server and loads as the user types.

## When not to use

- The answer is any number of options from fewer than 7: use `checkbox` options in a group.
- The answer is one option: use `combobox`, `select`, or `radio-group`.
- The control filters a list of records on a page: use `filter-bar`, which holds controls such as this one.
- The user chooses rows in a table: use `data-table` with `selectable`.

## Content rules

1. The label names the answer in plural, in sentence case with no colon: "Accounts with access".
2. The hint says what to choose: "Choose every account that needs to see this project."
3. A tag shows the full name of the option.
4. The remove button's name is "Remove" and the tag's name: "Remove Harbor Supply Company".
5. The count uses digits and the plural noun: "3 accounts selected".
6. The error states the fix: "Choose at least 1 account".

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the input. The chosen options are a list named "Selected:" and the label. The hint and error are joined by `aria-describedby`.
- 1.4.1 Use of color: a chosen option has a filled check box with a check, and a tag.
- 2.1.1 Keyboard: typing narrows the list. Arrow Down and Arrow Up open the list and move through the options. Enter adds the active option, or removes it when it is chosen. Escape closes the list. In an empty input, Backspace removes the last tag, and Arrow Left moves to the remove buttons of the tags.
- 2.5.8 Target size: the field is 40 px tall. The remove button is 24 px wide and as tall as its tag.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.
- 4.1.2 Name, role, value: the list has `aria-multiselectable="true"`, and each option has `aria-selected`.
- 4.1.3 Status messages: the status region announces each added or removed option and the count.
- ARIA pattern: Editable Combobox With List Autocomplete of the WAI-ARIA Authoring Practices, with a multiselectable listbox.

## Related items

- `combobox`: the single choice, and the list this control uses.
- `checkbox`: the choice of several from a short list.
- `filter-bar`: holds multiselect controls above a list of records.
- `form-field`: the label, hint, and error structure.
