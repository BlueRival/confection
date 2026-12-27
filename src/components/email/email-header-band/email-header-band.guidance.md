## When to use

- The top of every email built from `single-column-email`, `announcement-email`, `alert-email`, and `digest-email`.

## When not to use

- The top of a web page: use `site-identifier` or `app-header`.
- The top of a printed document: use `document-title-block`.
- The line in the brand colors above the band: use the brand band row of the email layout.

## Content rules

1. The account name is the full official name: "Harbor Supply Company", "Example Company".
2. The logo `alt` text states the account name, or "Example Company" for a message from Example Company itself.
3. The band holds no link, no date, and no other text.

## Accessibility

- 1.1.1 Non-text content: the logo has alt text. With images off, the account name and the blue cell still identify the sender.
- 1.4.3 Contrast (minimum): white text on brand blue meets 4.5:1.
- 1.3.1 Info and relationships: the layout tables have `role="presentation"`.
- ARIA pattern: none.

## Related items

- `single-column-email`, `announcement-email`, `alert-email`, `digest-email`: the layouts that use the band.
- `email-preheader`: the hidden text before the band.
- `email-footer-with-legal-text`: the end of the email.
- `site-identifier`: the web form of an account identity block.
- `divider`: its brand look is the web form of the 4 color stripe.
