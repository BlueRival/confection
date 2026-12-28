## When to use

- Show a short preview of what a link leads to, such as a person, a project, or an order, so the reader can decide whether to follow it.
- Use it in lists and text with many links of the same kind, where following each one would cost time.

## When not to use

- The reader needs the content to do the task. Show it on the page.
- The content opens with a click: use `popover`.
- The text is a short name or hint for a control: use `tooltip`.
- The trigger is not a link. A person on a touch screen never sees the card, and only a link takes them to the content.

## Content rules

1. Put nothing in the card that is not also on the page the link leads to.
2. Start with the name of the thing, then give 2 to 4 facts that help the reader decide.
3. Use at most 2 links or buttons, and no fields.
4. Set `label` to say what the card is about: "About Dana Ortiz".
5. Keep the delay. A card that opens at once gets in the way of a pointer that only passes over. A delay of 0 fits a page with a single card.
6. When the preview is loaded on `cf-open`, show a `skeleton` of the final size until it arrives.

## Accessibility

- 1.4.13 Content on hover or focus: Escape closes the card, the pointer can move onto it, and it stays open until the pointer and the focus have left.
- 2.1.1 Keyboard: keyboard focus on the link opens the card, and Tab moves into its links. Focus from a mouse click does not open it.
- 2.4.3 Focus order: the card follows the link. When Escape closes a card that holds the focus, the focus goes back to the link.
- 2.4.11 Focus not obscured: the card opens beside the link and never over it.
- 4.1.2 Name, role, value: the card is a `group` named by `label`.
- ARIA pattern: none. The card adds nothing to the name of the link, so a screen reader user who follows the link misses nothing.

## Related items

- `popover`: content that opens with a click.
- `tooltip`: a short name or hint.
- `link`: the trigger.
- `card`: the same details on the page. The example "Contact card" shows the ways to reach a team.
