## When to use

- Close every public Example Company web page with the owner name, the product name when there is one, the standard links, and the official-site statement.
- Place it above the legal line in a `page-footer-block`.

## When not to use

- Links to site sections and help topics: use the link columns of `page-footer-block`.
- The top of a page: use `page-header-block`.
- Showing a logo alone: the logo is a part the consumer supplies. This item does not draw a logo.

## Content rules

1. The account is "Example Company". The product, when there is one, is the product name, such as "Example Company Services".
2. The 6 links, in this order: About Example Company, Privacy policy, Refund policy, Terms and conditions, Contact us, Accessibility statement. Each link text is its destination name with no verb.
3. The logo alt text is "Example Company".

## Accessibility

- 1.3.1 Info and relationships: the block is a `section` with an accessible name, and the links are a list.
- 1.4.3 Contrast (minimum): `color.text.on-brand` meets 4.5:1 on `color.background.brand` in both modes.
- 1.4.1 Use of color: links are underlined.
- 2.4.7 Focus visible: the focus ring is the base focus ring.
- 2.5.8 Target size (minimum): each link is at least 24 CSS pixels tall, and 44 at narrow.
- ARIA pattern: none.

## Related items

- `page-footer-block`: contains this item above its legal line.
- `divider`: its brand look marks the top of a page. The identifier does not use it.
- `page-header-block`: the top of the page.
