## When to use

- The end of every email built from `single-column-email`, `announcement-email`, `alert-email`, and `digest-email`.

## When not to use

- The footer of a web page: use `page-footer-block` or `app-footer`.
- The footer of a printed page: use `running-header-and-footer`.
- A line that lets the recipient stop the messages: use `unsubscribe-line`, which follows the footer.

## Content rules

1. The reason says why the recipient got the email: "You received this email because you are a project owner in the Example Company Greenfield service organization."
2. The account is the full name of the account. The address is the street address, city, state, and ZIP code.
3. Link text names its destination: "View in browser", "Privacy policy". Never "click here".
4. The legal text states who may read the message, and what to do after a mistaken delivery. It is at most 3 sentences.
5. A reply mailbox of the sending team appears in the `reason` or the `legal` text.

## Accessibility

- 1.4.3 Contrast (minimum): 4.5:1 in light and dark. The secondary text and the links meet it on the subtle surface.
- 1.4.1 Use of color: links are underlined.
- 2.4.4 Link purpose: each link text states its destination.
- 1.3.1 Info and relationships: the layout tables have `role="presentation"`. The footer is paragraphs.
- 2.5.8 Target size (minimum): links in a stacked list are at least 44 px tall in the narrow range.
- ARIA pattern: none.

## Related items

- `single-column-email`, `announcement-email`, `alert-email`, `digest-email`: the layouts that use the footer.
- `unsubscribe-line`: the line after the footer in an email that is not a service message.
- `email-header-band`: the top of the email.
- `link`: the style of the links.
