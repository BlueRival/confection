## When to use

- The user agrees to a statement or turns on one option, and the choice is saved when the form is submitted.
- The user chooses any number of options from a short list, such as the alerts to receive.
- A parent option controls a set of child options and shows when only some are on (the mixed state).

## When not to use

- Exactly one option must be chosen from a list: use `radio-group`.
- The setting takes effect at once with no submit: use `switch`.
- The list has more than about 7 options: use a `multiselect`.

## Content rules

1. The label states the option so that checking it means yes: "Send me budget alerts".
2. Start every label in a group with the same kind of word, and keep them short.
3. A label for agreeing states the commitment: "I confirm the data classification is correct".
4. The hint says what happens when the box is on, not how to use the box.
5. The legend of a group asks a question or names the choice: "Which alerts do you want?".
6. The error states the problem and the fix: "Confirm the data classification to continue".
7. Mark the options that are optional with "(optional)". Do not mark required options with an asterisk.

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the checkbox. The hint and error are joined by `aria-describedby`. A group is a `fieldset` with a `legend`.
- 1.4.1 Use of color: the check and the minus show the state in addition to color.
- 1.4.11 Non-text contrast: the box border meets 3:1 against the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size (minimum): the whole row is the target, at least 24 by 24 px.
- 3.3.1 Error identification: the error states the problem, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.
- ARIA pattern: native `input type="checkbox"`. The mixed state uses the native `indeterminate` property, which assistive technology reports as "mixed".

## Related items

- `form-field`: the structure of a label, hint, and error. A checkbox draws its own label to the right.
- `inline-validation-message`: the error message.
- `form`: checks the answers and lists every problem at the top.
- `radio-group`: exactly one choice. `switch`: a setting that applies at once.
