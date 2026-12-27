## When to use

- Start a report, a plan, an assessment, or a policy document on its cover page or first page.
- Show the date, version, classification, and author of a document where the reader sees them first.

## When not to use

- The title of a slide: use `slide-title`.
- The top of a web page: use `page-header-block`.
- Text repeated on every page: use `running-header-and-footer`.

## Content rules

1. The eyebrow is the full account name.
2. The title names the document in sentence case, with no final period and at most 12 words.
3. The subtitle is one sentence that states what the document covers.
4. The facts, in this order: Date, Version, Classification, Prepared by. A document may leave out a fact that does not apply.
5. The classification is one of the company's classification words, such as "Internal" or "Public".

## Accessibility

- 1.3.1 Info and relationships: the title is the first heading (`h1`) of the document. The facts are a description list.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the title wraps and does not overflow at 320 CSS pixels and 200 percent text.
- 1.1.1 Non-text content: the brand band is decoration and carries `aria-hidden="true"`.
- ARIA pattern: none.

## Related items

- `divider`: its brand look is the thick band at the top edge.
- `running-header-and-footer`: the repeated text on the pages after the cover.
- `page-number`: the page number in the footer.
- `slide-title`: the equivalent for a slide.
