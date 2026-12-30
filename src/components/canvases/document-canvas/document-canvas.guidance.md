## When to use

- Show a report, a letter or a contract in an application as it will look on paper, before it is printed or saved as a PDF.
- Print content of any length with a header, a footer and page numbers on every sheet, without a decision about where each page ends.

## When not to use

- Text to read on a screen: use `section` and `paragraph`, which fit the width of any screen. A sheet on a phone is small.
- One sheet whose content you place yourself, such as a form: use `document-page`.
- Slides: use `slide-frame`.

## Content rules

1. Put headings, paragraphs, figures and tables between the tags one after another, without a wrapper around them. Each that fits on a sheet stays whole, and the canvas sets the space between them.
2. Write a long table as one `table` and a long list as one list. One that is longer than a sheet goes on on the next, between two rows or items, and the table shows its header row there again. A picture, or any other block that is taller than a sheet, makes its sheet longer.
3. Start a chapter on a new sheet with the class `cf-page-break-rule--start-new-page` on its heading.
4. `header-start` holds the title of the document and `footer-start` its classification. Keep each to a few words: a header is one line.
5. Choose `letter` for readers in North America and `a4` for the rest of the world.

## Accessibility

- 1.3.2 Meaningful sequence: the blocks keep their order, on the sheets and for a screen reader. A table or a list on several sheets is still one, and the repeated header rows are hidden from a screen reader.
- 1.4.10 Reflow: a sheet keeps the layout of paper, so it gets smaller on a narrow screen and does not reflow. Offer the same text as a page too.
- 2.4.6 Headings and labels: each sheet is a region named "Page 2 of 6".
- ARIA pattern: none. Each sheet is a `section` with its name.

## Related items

- `document-page`: one sheet, with its content placed by hand.
- `page-break-rule`: the classes that start a sheet or keep blocks together.
- `cover-page`, `table-of-contents`, `signature-block`: parts of a document.
- `button`: with the icon `printer` and `window.print()`, the button that prints. The example Print control shows it.
