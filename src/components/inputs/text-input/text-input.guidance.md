## When to use

- Ask for an answer of one line: a name, an email address, a phone number, a project id, an amount.
- Ask for a number that is an identifier, such as a ZIP code or a cost center. Use `type="text"` with `inputmode="numeric"`, because `type="number"` changes the value on scroll and drops leading zeros.

## When not to use

- The answer can be more than one line: use `textarea`.
- The answer is one of a known set of fewer than 7 options: use `radio-group`. 7 or more: use `select` or `combobox`.
- The answer is a date: use `date-picker`.
- The field searches content: use `search-input`.
- The field is a password: use `password-input`.

## Content rules

1. The label names the answer in sentence case with no colon: "Owner email address".
2. A unit goes in the label as well as in the prefix or suffix: "Monthly budget, in dollars".
3. The hint gives an example in the exact format: "For example, storefront-prod."
4. The error states the problem and the fix: "Enter an email address in the format name@example.com".
5. Do not use placeholder text for instructions or examples. It disappears when the user types and its contrast is lower than the label's.
6. Mark the fields that are optional with "(optional)". Do not mark required fields with an asterisk.
7. Keep the label above the box unless space is short. `floatingLabel` puts the label inside the box, where it has one line: use it only with labels of about 25 characters or fewer, because a longer label is cut off.
8. Use `floatingLabel` on every field of a form that can take it, or on none. A field with a fixed `width` keeps its label above the box.
9. An icon at the start of the box repeats what the label says and never replaces it: an envelope in "Email address". Give an icon to every field of a form or to none.
10. Use `clearable` for an answer that people often replace as a whole, such as a project id. Do not use it on every field of a long form: each button is one more stop for the keyboard.

11. For an answer with a real limit set `maxlength`. `character-count` shows how much is left: `always`, or `over` for only when the text is too long. The usual `over-limit="warn"` keeps a long text and shows an error; `stop` cuts it off and says how many characters are gone.

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`.
- 1.3.5 Identify input purpose: set `autocomplete` for personal data, such as `email`, `tel`, and `postal-code`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.
- 3.3.2 Labels or instructions: every input has a visible label, except where the context names it.
- 4.1.3 Status messages: near the limit the remaining count is announced after a pause in typing. What was cut off is announced at once.
- 1.4.11 Non-text contrast: the border meets 3:1 against the control and the surface in both modes.
- A floating label stays visible: it moves to the top of the box when the field has the focus or an answer, and it is the same `label` in both places.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 2.5.8 Target size: the clear button is 32 px square. It is named after the field, "Clear Project id", and puts the focus back in the input.
- ARIA pattern: native `input`. No ARIA role is added.

## Related items

- `form-field`: the label, hint, and error structure.
- `inline-validation-message`: the error message.
- `form`: checks the answers and lists every problem at the top.
- `textarea`, `select`, `search-input`, `password-input`, `date-picker`: other kinds of answer.
