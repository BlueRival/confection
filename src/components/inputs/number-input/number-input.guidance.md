## When to use

- Ask for an amount or a quantity: a budget in dollars, a retention period in days, a percentage, a count.
- Ask for a number with a unit or a currency sign, using a prefix or suffix.
- Ask for a number with a lowest or highest value that the user needs to hear about in plain words.

## When not to use

- The number is an identifier, such as a ZIP code, a phone number, or a cost center code. Use `text-input` with `inputmode="numeric"`, because identifiers keep leading zeros and are not quantities.
- The user picks an approximate value on a range: use `slider`, with this item beside it for an exact value.
- The number is a date or a time: use `date-picker` or `time-picker`.
- The user steps through a small count with plus and minus buttons. This system does not provide step buttons. Use this item and let the user type.

## Content rules

1. The label names the answer with its unit: "Monthly budget, in dollars".
2. The hint gives an example in the exact format: "For example, 12,500."
3. The error states the problem and the fix. The field reads a number with the group and decimal marks of the language of the page, so "1.250,5" in Spanish is 1250.5, and its examples are written in those marks. The built-in messages are "Enter a number using digits, such as 1,250 or 12.5", "Enter a whole number with no decimal part", "Enter a number that is 100 or more", and "Enter a number that is 500,000 or less".
4. Say the limits in plain words in the hint when they are not obvious: "Between 30 and 3,650 days."
5. Mark optional fields with "(optional)". Do not mark required fields with an asterisk.

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`.
- 1.3.5 Identify input purpose: the field sets `autocomplete="off"` unless the consumer names a purpose.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.
- 3.3.2 Labels or instructions: every input has a visible label and states its unit.
- 1.4.11 Non-text contrast: the border meets 3:1 against the control and the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- ARIA pattern: native `input`. No ARIA role is added. The prefix and suffix are hidden from screen readers, so the unit is in the label.

## Related items

- `text-input`: the field that this item is based on, and the item for number-like identifiers.
- `form-field`: the label, hint, and error structure.
- `slider`: picks an approximate number on a track.
- `inline-validation-message`: the error message.
