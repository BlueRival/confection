## When to use

- A card or table row needs a short note about its own content, such as "Budget updated 2 hours ago".
- A row has a problem that needs one sentence and one link, such as "Billing link failed. Retry".
- A panel confirms a small result, such as "Settings saved".
- A control of your own needs an error or a confirmation under it, as the fields of the library have: set `plain`, give the message an `id`, and name it in the `aria-describedby` of the control. A field of the library draws its own error: set its `error`.

## When not to use

- The message needs a title, several sentences, or a list: use `callout`.
- The message applies to the whole page or site: use `alert-banner`.
- The message reports an action that just finished and then goes away: use `toast`.
- The message shows the live state of a service: use `status`.

## Content rules

1. Write one sentence in sentence case. A final period is optional, and the same across a page.
2. Say what happened or what is true, then what to do: "Billing link failed. Retry".
3. Name the action with a verb: "Retry", "View budget".
4. Do not repeat the variant in the text. The icon and the hidden prefix carry it.
5. Use at most 1 inline message in a card. Use `callout` for more.

## Accessibility

- 1.4.1 Use of color: the icon shape and the hidden prefix give the variant. The color adds to them.
- 1.4.3 Contrast (minimum): the text meets 4.5:1 on each surface in both modes.
- 1.4.11 Non-text contrast: the icon and the border meet 3:1.
- 4.1.3 Status messages: `role="alert"` for an error message that appears after load, `role="status"` for the others. A message that is on the page at load has no role. The page sets the role with the `live` attribute (`alert` or `status`), because the tag puts the role on its own surface.
- 2.5.8 Target size (minimum): the action is at least 24 px tall.
- 1.3.1 Info and relationships: the icon is decoration (`aria-hidden="true"`).

## Related items

- `callout`: larger messages in the flow of a page.
- `form-field`: draws the error of its field as a plain inline message.
- `alert-banner`: a message for a whole page.
- `toast`: a message that goes away.
- `status`: a live status.
