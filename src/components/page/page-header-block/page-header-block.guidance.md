## When to use

- Start a read-only web page, such as a policy page, a report, or an account guide.
- Start the first page of an HTML report.

## When not to use

- An application header with menus, search, or account actions: use a navigation component.
- The title of the page content: use a heading in the page body.
- A header for a printed document: use `document-title-block`.

## Content rules

1. The site name is the name of the site or service, in title case as its owner writes it, with no tagline.
2. The account name is the full legal name of the account that runs the site.
3. The links are 2 to 6 top-level pages. Link text is the page name, 1 to 3 words.
4. Exactly one link has `aria-current="page"` when the current page is in the list.

## Accessibility

- 1.4.1 Use of color: the current page is shown by bold text and a heavy underline bar, not by color alone.
- 1.4.3 Contrast (minimum): `color.text.on-brand` meets 4.5:1 on `color.background.brand` in both modes.
- 2.4.7 Focus visible: the focus ring is the base focus ring.
- 2.5.8 Target size (minimum): each link is at least 44 CSS pixels tall.
- 1.1.1 Non-text content: the brand band is decoration and carries `aria-hidden="true"`.
- ARIA pattern: landmarks. The block is a `header` element and the links sit in a `nav` with `aria-label`.

## Related items

- `divider`: its brand look is the band at the top edge.
- `container`: the page margins.
- `page-footer-block`: the bottom of the page.
- `page-footer-block`: the identification at the foot of the page.
