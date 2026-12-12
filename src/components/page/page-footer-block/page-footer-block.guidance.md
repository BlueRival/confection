## When to use

- End a read-only web page, such as a policy page, a report, or an account guide.
- Give readers links to related pages, help, and contacts at the end of a page.

## When not to use

- The identification of the account alone, with no link columns: use `site-identifier`.
- The footer row of a printed page: use `running-header-and-footer`.
- Page-to-page navigation inside content, such as next and previous: use a pagination component.

## Content rules

1. A group has a heading of 1 to 3 words and 3 to 6 links.
2. A page has 1 to 4 groups. More than 4 groups need a sitemap page.
3. Link text is the page name with no verb.
4. The legal line states the copyright holder and year, such as "Copyright 2026 Example Company".

## Accessibility

- 1.3.1 Info and relationships: the block is a `footer` element. Each group is a heading followed by a list. The `heading-level` setting (1 to 6, default 2) gives the group headings the level that fits the page outline.
- 1.4.3 Contrast (minimum): `color.text.link` and `color.text.secondary` meet 4.5:1 on `color.background.surface-subtle` in both modes.
- 1.4.1 Use of color: links are underlined.
- 2.4.7 Focus visible: the focus ring is the base focus ring.
- 2.5.8 Target size (minimum): each link is at least 24 CSS pixels tall, and 44 at narrow.
- ARIA pattern: landmarks. The `footer` of the page is the `contentinfo` landmark.

## Related items

- `site-identifier`: the identification inside this item.
- `container`: the page margins.
- `page-header-block`: the top of the page.
