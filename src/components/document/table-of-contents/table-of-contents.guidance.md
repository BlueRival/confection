## When to use

- Open a report of more than 12 pages or a policy document of more than 6 pages.
- List the sections, the appendices, and the list of figures of a guide that readers print or file as a PDF.
- Link to the headings of a long HTML report, where each entry is a link.

## When not to use

- Navigation inside a web application or a site: use `side-navigation` or `primary-navigation`.
- The steps of a form: use `multi-step-form`.
- A document of 3 pages or fewer: leave the table out.
- A short list of links to related pages: use `unordered-list`.

## Content rules

1. The heading is the word "Contents". It has no number and no final period.
2. List the executive summary first, without a number. List the numbered sections next, in order. List the appendices last.
3. A level 1 entry shows its number, a space, and the title: "3 Cost by account". A level 2 entry shows "3.1 Spend by project".
4. An entry repeats the heading text exactly as it is written in the document.
5. The list has at most 2 levels and at most 30 entries on one page.
6. Page numbers are the printed page numbers. The cover is page 1 and carries no number.
7. Check that each page number matches the page where the heading appears before the document is issued.

## Accessibility

- 1.3.1 Info and relationships: the block is a `nav` element named by its heading with `aria-labelledby`. The entries are an ordered list.
- 1.4.3 Contrast (minimum): `color.text.primary` meets 4.5:1 on `color.background.surface` in both modes. The leader is decoration and carries `aria-hidden="true"`.
- 2.4.5 Multiple ways: the table of contents is one way to find a section, next to the bookmarks of the PDF.
- 2.5.8 Target size (minimum): each entry link is 24 px tall.
- 1.4.4 Resize text: long titles wrap at 200 percent text and do not overflow.
- ARIA pattern: none.

## Related items

- `section-number`: the number in each title.
- `page-number`: the page number as printed in the footer.
- `running-header-and-footer`: the page furniture on the contents page.
- `document-page`: the sheet that holds the block on its own page.
