## When to use

- Text search across the guides, services, standards, forms, and news of a service.
- A result set of 0 to several hundred items of mixed types, ranked by relevance.
- The page that opens when the reader submits the search field of the app header.

## When not to use

- A list of records that the reader manages, with sortable columns: use `list-page`.
- Search inside 1 table: use the filters of that table.
- A short set of known links: use `section-landing-page`.

## Content rules

1. The `h1` is "Search results". The count line carries the query: `9 results for "firewall"`. Use "1 result" for 1.
2. A result title is the title of the page, with the same words as the page `h1`.
3. The path uses the names of the parent pages, separated by " / ".
4. A snippet is 1 or 2 sentences taken from the page, around the first match. It is at most 200 characters.
5. Type names are singular on the tag ("Guide") and plural in the filter ("Guides").
6. The no-results guidance has these steps, in this order: check the spelling, use fewer or different words, search for the name of a service. It ends with a link to browse all guides and a link to ask the Example Company support team.
7. The no-results text does not blame the reader and does not use "Oops" or an exclamation mark.

## Accessibility

- 1.3.1 Info and relationships: the search form is a `search` landmark. The results are an ordered list. Each result title is an `h2`.
- 1.3.1 Info and relationships: the title is a real heading. The `heading-level` setting (1 to 6, default 1) gives it the level that fits the page outline, and each result title is one level below it.
- 3.3.2 Labels or instructions: the search field has a visible label above it.
- 1.4.1 Use of color: a match has bold text and a background. A type has a text tag.
- 4.1.3 Status messages: the count uses `role="status"`, so the new count is announced after a search or a filter.
- 2.4.4 Link purpose: a result link names the page it opens.
- 1.4.10 Reflow: 1 column at 320 CSS pixels.
- 2.5.8 Target size: controls are at least 44 px on narrow and default screens.
- ARIA pattern: None.

## Related items

- `app-shell`: the frame. Its header holds the search field that opens this page.
- `text-input`, `button`, `radio-group`, `select`, `tag`, `pagination`, `empty-state`: the parts.
- `list-page`: for records that the reader manages.
- `home-page`, `section-landing-page`: where people browse instead of search.
