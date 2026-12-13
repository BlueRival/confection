## When to use

- End a policy document, a standard, or a plan with the list of its approved versions.
- Show a reader which version is current and what changed since the version they know.

## When not to use

- The release notes of a product: use the changelog page of the product.
- The version of the document at the top of the first page: use `document-control-block`.
- Comparing items across the same fields: use `table`.

## Content rules

1. The columns are Version, Date, Change, and Approved by, in this order.
2. List the newest version first. Add one row for each approved version.
3. A version is a number such as "1.2". A draft is not listed.
4. A date is an ISO date: 2026-10-30.
5. The Change cell states what changed in one sentence, such as "Added clause 4.6 on label values".
6. Approved by names a role, such as "Example Company Chief Information Security Officer".
7. Place the table last in the document, after the final numbered section.

## Accessibility

- 1.3.1 Info and relationships: a real `table` with a `th scope="col"` for each column and a `th scope="row"` for each version.
- 1.4.1 Use of color: the current row is marked by the word "Current", and the background is a second cue.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on `color.background.surface` and on `color.background.brand-subtle` in both modes.
- 2.1.1 Keyboard: the scroll wrapper takes focus so that the keyboard can scroll a wide table.
- ARIA pattern: none.

## Related items

- `table`: the compact table that this item uses.
- `document-control-block`: the current version and dates at the top of the document.
- `policy-document`: the layout that places this table last.
- `page-break-rule`: keeps a row on one page.
