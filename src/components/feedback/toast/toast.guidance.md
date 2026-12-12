## When to use

- Confirm an action the user just took, such as "Project storefront-prod created".
- Offer a single follow-up for that action, such as Undo.
- Report a background result that needs no decision, such as "Export started".

## When not to use

- The message must stay on the page until the user acts on it: use `alert-banner`.
- The message needs a decision before the user can continue: use `modal-dialog` or `confirmation-dialog`.
- The message is about one field: use `inline-validation-message`.
- The message has more than 1 sentence, a list, or several actions: use `alert-banner` or a callout.
- The user must not miss the message and cannot undo the action: use `alert-banner` with the error variant.

## Content rules

1. Write one sentence that names the thing and the result: "Project storefront-prod created".
2. Use the past tense for a finished action. Do not use "successfully".
3. Use sentence case and no final period for a short message.
4. Name the action with one word or a short verb phrase: "Undo", "View budget".
5. Do not put the only copy of important information in a toast. A toast goes away.

## Accessibility

- 4.1.3 Status messages: each toast is a live region. Role `status` with `aria-live="polite"` for info, success, and warning. Role `alert` for error. The region exists before the first toast arrives.
- 2.2.1 Timing adjustable: the timer pauses on hover and focus, and an error toast does not close by itself.
- 1.4.1 Use of color: each variant has its own icon shape and a hidden text label.
- 1.4.3 Contrast (minimum): the message and the buttons meet 4.5:1 on the inverse surface in both modes.
- 2.1.1 Keyboard: the action and the close button work with Tab, Enter, and Space.
- 2.3.3 Animation from interactions: motion is removed under reduced motion.
- 2.5.8 Target size (minimum): the action and the close button are at least 32 px tall.
- ARIA pattern: Alert (WAI-ARIA Authoring Practices) for error, status role for the others.

## Related items

- `alert-banner`: a message that stays on the page.
- `modal-dialog`, `confirmation-dialog`: messages that need a decision.
- `button`: the Undo action is a text button.
