## When to use

- The user must choose one option from 2 to 6 options, and seeing all of them helps the choice.
- An option needs a short explanation under its label.

## When not to use

- 7 or more options: use `select` or `combobox`.
- The user may choose more than one: use `checkbox` in a group.
- The answer is yes or no for a single setting: use `checkbox` or `switch`.
- The choice switches a view and does not set a value: use `tabs`, or `button-group` with `selection`.

## Content rules

1. The legend asks the question in sentence case: "Which environment is this for?".
2. Option labels are short, sentence case, and different from each other in their first words.
3. List the options in an order the user expects: the most common first, or a natural order such as dev, test, prod.
4. Use an option hint for an explanation of one or two sentences. Do not use it for instructions that every user needs.
5. The error states the problem and the fix: "Select the environment this project is for".
6. Mark the group as optional with "(optional)" in the legend. Do not mark required groups with an asterisk.

## Accessibility

- 1.3.1 Info and relationships: the options sit in a `fieldset` named by a `legend`. The group hint and error are joined to the fieldset by `aria-describedby`. An option hint is joined to its radio.
- 1.4.1 Use of color: the dot shows the selected option in addition to color.
- 1.4.11 Non-text contrast: the circle border meets 3:1 against the surface in both modes.
- 2.1.1 Keyboard: the arrow keys move and select, with one tab stop for the group.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): each row is the target, at least 24 by 24 px.
- 3.3.1 Error identification: the error states the problem, starts with "Error:" for screen readers.
- ARIA pattern: native `input type="radio"` in a `fieldset`. No ARIA role is added. This is the radio group pattern of WAI-ARIA Authoring Practices, which native radios already provide.

## Related items

- `form-field`: the legend, hint, and error structure.
- `inline-validation-message`: the error message.
- `form`: checks the answers and lists every problem at the top.
- `checkbox`: any number of choices. `select`: 7 or more options.
