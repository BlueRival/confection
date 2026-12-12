## When to use

- At the end of a content page, a guide, or a service page, to learn whether it helped.
- The consumer has a place to send short feedback.

## When not to use

- You need a rating scale or a survey: use a form.
- The user reports a problem that needs a reply: link to a contact form.
- The page is a transaction confirmation: ask in a follow-up email.

## Content rules

1. The question is a yes or no question about the page: "Was this page helpful?".
2. The comment label for No is "How can we improve this page?". The hint warns about personal information.
3. The thank-you message is "Thank you for your feedback." It makes no promise of a reply.
4. Use sentence case.

## Accessibility

- 1.3.1 Info and relationships: the buttons sit in a `fieldset` named by its `legend`.
- 1.4.1 Use of color: the pressed button has a check icon and a heavier border.
- 2.1.1 Keyboard: every control works from the keyboard.
- 2.4.3 Focus order: focus moves to the comment field when it opens and to the thank-you message when it replaces the controls.
- 3.3.2 Labels or instructions: the comment field has a label and a hint.
- 4.1.2 Name, role, value: the buttons set `aria-pressed`.
- 4.1.3 Status messages: the thank-you message is in a `role="status"` region.

## Related items

- `textarea`: the comment field.
- `button`: the buttons.
- `live-region-announcer`, `toast`: other ways to confirm.
