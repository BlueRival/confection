## When to use

- The top page of a section of a service, such as "Security and compliance" inside the guides.
- A section with 3 to 12 child pages that people reach from this page.
- A page that people reach from the header navigation or from a breadcrumb.

## When not to use

- The front page of a whole service: use `home-page`.
- A section with 1 or 2 child pages: link to them from the parent page.
- A long list that people search or filter: use `list-page`.
- A page with live figures for signed-in users: use a `metric-strip` over a `grid` of `card`s.

## Content rules

1. The `h1` is the name of the section as it appears in the navigation: "Security and compliance".
2. The intro says what the section covers and who it is for, in plain language.
3. A card title is the name of the child page, with the same words as the page `h1`.
4. A card sentence says what the reader gets from the page, in 1 sentence with a figure when there is one.
5. The page count is a digit and the word "pages": "8 pages". A card with 1 page says "1 page".
6. The footer sentence names a next step with a literal link: "Read the landing zone guide".

## Accessibility

- 2.4.8 Location: the breadcrumb shows where the page is, and the current page has `aria-current="page"`.
- 1.3.1 Info and relationships: the heading order is `h1`, `h2` for groups, and `h3` for cards, with no level skipped.
- 1.3.1 Info and relationships: the level of the page heading is `heading-level` (1 to 6, default 1). A group heading is the next level, and a card title is the level after it in a grouped page, or the next level after the page heading in a flat page.
- 2.4.4 Link purpose: the card title names the page that the link opens.
- 2.4.7 Focus visible: the focus ring surrounds the whole card, which is the link target.
- 1.4.10 Reflow: 1 column at 320 CSS pixels.
- 2.5.8 Target size: the whole card is the target.
- ARIA pattern: None.

## Related items

- `app-shell`: the frame.
- `breadcrumb`, `card`, `key-value-list`: the parts.
- `home-page`: the front page of the service.
- `list-page`: for a long list of child pages.
