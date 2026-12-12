## When to use

- A list or table has more items than fit on one page, such as 236 audit log entries.
- The user needs to find a position in the list, return to it, or tell someone else which page it is on.
- The server returns the list one page at a time.

## When not to use

- The list has fewer than 2 pages: show no pagination.
- The user filters or searches a short list: use `search` and filters.
- The list is a feed where position does not matter: use a "Load more" `button`.
- The pages are sections of a site: use `breadcrumb` or navigation links.

## Content rules

1. The summary names the items: "Showing 21 to 40 of 236 audit log entries". The default noun is "results".
2. The page size label is "Rows per page". Offer 3 to 5 sizes, such as 10, 20, 50, and 100.
3. Previous and next say "Previous" and "Next". Their accessible names are "Previous page" and "Next page".
4. A page control's accessible name is "Page 3". The current page adds ", current page".
5. Use digits for page numbers and counts.
6. Do not show pagination for a single page.

## Accessibility

- 1.3.1 Info and relationships: the controls sit in a `nav` landmark named "Pagination" inside a list.
- 1.4.1 Use of color: the current page is filled and bold, and it sets `aria-current="page"`.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on its surface in both modes. The current page meets 4.5:1 on its fill.
- 1.4.11 Non-text contrast: the select border and the focus ring meet 3:1.
- 2.1.1 Keyboard: every control works with Tab, Enter, and Space (buttons).
- 2.4.7 Focus visible: the focus ring is 2 px, offset 2 px.
- 2.5.8 Target size (minimum): every control is 40 px tall and at least 40 px wide.
- 4.1.2 Name, role, value: page controls have names that include the page number. The summary is a polite live region.
- ARIA pattern: none. The native `nav`, list, `a`, `button`, and `select` give the semantics.

## Related items

- `table`: a table that has more rows than one page.
- `button`: "Load more" for a feed.
- `link`: the page links are links.
- `dropdown-menu`: a menu of actions.
- `breadcrumb`, `tabs`: navigation between pages and views of a site.
