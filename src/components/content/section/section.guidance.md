## When to use

- Divide a long text, such as a report, a policy or a guide, into parts with headings.
- Number those parts, so that other text can cite them: "see section 4.2". The numbers follow by themselves when a section is added, moved or removed.
- Add appendices to a report: sections with `numbering="letters"` and `number-label="Appendix"`.
- Give a page headings at the right level without counting them. A section in a section has a heading one level lower.

## When not to use

- The steps of a task: use `ordered-list` or `process-list`.
- Numbered clauses that are single sentences: use `ordered-list` with lists in it.
- Parts that the reader opens one at a time: use `accordion`.
- One heading with its own size and level: use `heading`.
- A group of content with a border: use `card`.

## Content rules

1. The heading names the finding when there is one: "Cloud spend rose 8 percent in the third quarter of 2026". It names the topic when there is none: "Spend by account".
2. Use at most 3 levels. Divide the text differently when it needs a fourth.
3. Do not write a number in the heading. The section writes it.
4. Cite a section with a link that shows its number: `<cf-link href="#label-values" section-text="number">section</cf-link>`. A number typed by hand is wrong after the next change.
5. Give a section that other text cites its own `id`. An `id` made from the heading changes when the heading is written differently.
6. Use letters for appendices and numbers for the body. Use `numbering="none"` for a part before the first section, such as a summary.
7. Set `start` only on the first section of a page that continues another page.
8. Put text in a `paragraph` or another element. The content of a section has equal space between its elements.

## Accessibility

- 1.3.1 Info and relationships and 2.4.6 Headings and labels: the heading is a real heading element. Its level follows the sections around it, so no level is skipped. Set `heading-level` on the outer section when the page needs another first level.
- 2.4.10 Section headings: each part of the text has a heading that a screen reader can list.
- 1.4.3 Contrast (minimum): the number and the heading meet 4.5:1 on the surfaces of the page in both modes.
- The number is part of the text of the heading, so a screen reader says it.
- The section has no landmark role: a page with many sections would have too many landmarks.
- ARIA pattern: none.

## Related items

- `table-of-contents`: lists the sections of the page with their numbers.
- `link`: with `section-text` it shows the number or the heading of a section.
- `heading`: a heading alone.
- `document-page`: the sheet of paper that sections of a printed document lie on.
