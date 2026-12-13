## When to use

- A message the recipient chose to receive, such as a newsletter, a digest, or a program announcement.
- Any message that is not a service message and goes to a list.

## When not to use

- A service message that the recipient must receive, such as a security alert or a billing notice: use a reason line in the footer and a link to manage contacts.
- A message in a web page: use `page-footer-block`.

## Content rules

1. The sentence names the list: "You are on the Example Company support team updates list."
2. The link text is "Unsubscribe". The second link, when present, is "Manage preferences".
3. The unsubscribe link ends the subscription in one step. It needs no sign-in and asks no questions.
4. The line is in the plain-text part with the full URL of each link.
5. Send a message to someone who unsubscribed only when they asked for it again.

## Accessibility

- 2.4.4 Link purpose: each link text states what it does.
- 1.4.1 Use of color: links are underlined and semibold.
- 1.4.3 Contrast (minimum): 4.5:1 in light and dark.
- 2.5.8 Target size (minimum): links are at least 44 px tall in the narrow range.
- ARIA pattern: none.

## Related items

- `email-footer-with-legal-text`: the block above the line.
- `announcement-email`, `digest-email`, `single-column-email`: the layouts that use the line.
- `alert-email`: a service message that carries a reason line and no unsubscribe line.
