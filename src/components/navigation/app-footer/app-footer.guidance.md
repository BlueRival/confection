## When to use

- Place 1 app footer at the bottom of every company application and every multi-page company service.
- Use the default variant with the app header. Use the `light` variant with the `light` app header.

## When not to use

- A short page of an editorial site that needs only the identity and the required links: use `page-footer-block`.
- The footer of a printed page: use `running-header-and-footer`.
- Links that apply to one section only: use `side-navigation`.

## Content rules

1. Use at most 4 sections with at most 6 links each. Order the sections and the links from most to least used.
2. A section heading names the group with a noun, such as "Support". Use sentence case and no final period.
3. The standard company links, in this order: Accessibility, Privacy, Terms, Contact.
4. The account name is the full legal name. The copyright line reads "Copyright 2026 Example Company".

## Accessibility

- 1.4.3 Contrast (minimum): `color.text.on-brand` on `color.background.brand` meets 4.5:1 in both modes. In the `light` variant `color.text.link` meets 4.5:1 on `color.background.surface-subtle`.
- 1.4.1 Use of color: links are underlined.
- 2.4.7 Focus visible: all links show a focus ring that meets 3:1 on their surface.
- 2.5.8 Target size (minimum): links are 24 px tall, and 44 px at narrow.
- 1.3.1 Info and relationships: the footer is a `footer` element, each column is a list with a heading, and the identifier is a `section` with an accessible name.
- ARIA pattern: none.

## Related items

- `site-identifier`: the identifier inside the footer.
- `divider`: its brand look is the band on the top edge.
- `app-header`: the matching top of the page.
- `page-footer-block`: the tag for the foot of a page.
