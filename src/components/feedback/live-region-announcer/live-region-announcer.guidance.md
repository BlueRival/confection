## When to use

- A component changes something on screen and the user cannot see it with a screen reader, such as a copied value, a saved draft, or an export that started.
- Several components on one page need to announce through one shared place.

## When not to use

- The message is also shown as text on the page that the user can reach: put `role="status"` on that text.
- The message is about one form field: use `inline-validation-message`.
- The message needs a decision or an action: use `alert-banner` or `modal-dialog`.
- The message is long, or has links: show it on the page.

## Content rules

1. Write one short sentence: "Copied", "Draft saved", "Preparing export".
2. State the result. Do not announce what the screen already says to a screen reader through focus.
3. Use sentence case and no final period for 1 to 3 words. Use a final period for a full sentence.
4. Use assertive only for failures and time limits.
5. Do not include personal information in a message.

## Accessibility

- 4.1.3 Status messages: the polite region has `role="status"`, and the assertive region has `role="alert"`. Both set `aria-atomic="true"`.
- 1.3.1 Info and relationships: a change that sighted users see is also available as text to assistive technology.
- 2.2.1 Timing adjustable: a message is not the only way to learn of a time limit.
- Both regions exist before any text is set, so announcements are not lost.
- ARIA pattern: ARIA live regions (WAI-ARIA 1.2 `status` and `alert` roles).

## Related items

- `button`, when it copies, `combo-button`, when it is busy, `toast`: announce through this component.
- `toast`: a visible message that also reaches screen readers.
- `alert-banner`: a message that stays on the page.
- `inline-validation-message`: a message about one field.
