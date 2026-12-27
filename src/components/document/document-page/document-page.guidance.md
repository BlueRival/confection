## When to use

- Every page of a document: the pages of a report, its contents page and its appendices, and the pages of a `cover-page`, `one-pager`, `letter-document`, `memo-document`, `policy-document`, and `two-column-document`.
- A page that shows a report component in context, such as an `executive-summary` on a report page.
- A Tabloid landscape sheet, 17 by 11 inches, for an architecture sheet.

## When not to use

- A web page or a screen: use `container` and the page layouts.
- A slide: use the slide layouts.
- Text that reflows in Word or Google Docs: those mediums set the page size and margins in the file.

## Content rules

1. A sheet holds one page of one document. Content never continues past the `footer`.
2. The `header` shows the document title at the start and the section name at the end. The `footer` shows the classification at the start and "Page X of Y" at the end.
3. A cover page and a one-pager have no `header`.
4. The `band` holds one `divider` in the brand look and nothing else.
5. A `figures` strip shows values short enough for a quarter of the text area, such as "$1.28M" and "212".

## Accessibility

- 1.3.2 Meaningful sequence: the reading order is the `band`, the `header`, the `body`, and the `footer`. The `header`, `footer`, and `band` are artifacts in the tagged PDF.
- 1.4.3 Contrast (minimum): text is `color.text.primary` on `color.background.surface` and meets 4.5:1.
- 1.4.4 Resize text: the sheet grows taller when text wraps and clips nothing.
- 1.4.11 Non-text contrast: the border of the sheet on screen is decorative. The shadow is decorative.
- ARIA pattern: none. Each sheet is a `section` with an accessible name such as "Page 2 of 6".

## Related items

- `running-header-and-footer`, `page-number`: the rows in the `header` and `footer`.
- `divider`: its brand look is the content of the `band`.
- `page-break-rule`: the break rules for blocks inside the `body`.
- `cover-page`, `one-pager`, `letter-document`, `memo-document`, `policy-document`, `two-column-document`: the layouts that use the sheet.
