## When to use

- Point to 2 to 6 pages that relate to the current page, at the end of a section or in a side column.
- List guides, reports, or contacts that belong together.

## When not to use

- The links are the main navigation of the site: use `primary-navigation` or `side-navigation`.
- Each link needs an image or a status: use `card` with `href`.
- The link is inside a sentence: use `link`.

## Content rules

1. The link text names the destination in 2 to 6 words: "Request a service project".
2. Do not use "click here" or "read more".
3. A description is 1 sentence of 15 words or fewer, with a final period.
4. A link to another domain opens in a new tab, and a link within the company opens in the same tab, as `link` says.
5. List 2 to 6 links. Use `card` with `href` or a page section for more.

## Accessibility

- 1.3.1 Info and relationships: the list is a `ul` in a `nav` labelled by its title. The title is a real heading. The `heading-level` setting (1 to 6, default 2) gives it the level that fits the page outline.
- 2.4.4 Link purpose (in context): each link text names its destination.
- 1.4.1 Use of color: links are underlined.
- 2.5.8 Target size (minimum): each link is at least 24 px tall.
- ARIA pattern: landmark `navigation` with `aria-labelledby`. Use `aside` or `div` when the list is not a navigation aid.

## Related items

- `link`: a link inside a sentence.
- `card` with `href`: a link with a card surface.
- `unordered-list`: a list with no links.
- `icon`: the arrow icon and the external icon.
- `visually-hidden-text`: the hidden "(opens in a new tab)" text.
