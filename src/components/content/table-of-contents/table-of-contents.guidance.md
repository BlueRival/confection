## When to use

- Open a report of more than 12 pages or a policy document of more than 6 pages.
- List the sections, the appendices, and the list of figures of a guide that readers print or file as a PDF.
- Give the reader of a long page a list of its sections at the start. Each entry is a link.

## When not to use

- Navigation inside a web application or a site: use `side-navigation` or `primary-navigation`.
- The steps of a form: use `multi-step-form`.
- A document of 3 pages or fewer: leave the table out.
- A short list of links to related pages: use `unordered-list`.

## Content rules

1. The entries come from the `section` elements of the page. To change an entry, change the heading of its section.
2. The heading is the word "Contents", which it has by itself in the language of the page.
3. List 2 levels. Use `depth="3"` only for a guide that readers search by its smallest parts.
4. Put the summary first and the appendices last in the document. The list has the same order.
5. Set `pages` only for a document on `document-page` sheets. All the sheets must be in the page, because the number is the position of the sheet. The cover is page 1.
6. Name the element that holds the sections with `for` when the page has more than one document.
7. A table on paper whose sections are in another file is written by hand with the classes of this item: `cf-table-of-contents__entry`, `__link`, `__title`, `__leader` and `__page`.

## Accessibility

- 1.3.1 Info and relationships: the block is a `nav` element named by its heading with `aria-labelledby`. The entries are an ordered list.
- 1.4.3 Contrast (minimum): `color.text.primary` meets 4.5:1 on `color.background.surface` in both modes. The leader is decoration and carries `aria-hidden="true"`.
- 2.4.5 Multiple ways: the table of contents is one way to find a section, next to the bookmarks of the PDF.
- 2.5.8 Target size (minimum): each entry link is 24 px tall.
- 1.4.4 Resize text: long titles wrap at 200 percent text and do not overflow.
- ARIA pattern: none.

## Related items

- `section`: gives the entries, their numbers and their order.
- `in-page-navigation`: a list beside the text that marks the section in view.
- `running-header-and-footer`: the page number as printed in the footer.
- `document-page`: the sheet that holds the block on its own page.
