## When to use

- A full table that the body summarizes, such as cost by service project for every account in the quarterly cost report.
- The method and data sources of a calculation, such as how shared network costs are split between accounts.
- A list of every finding behind a `findings-summary`.
- A glossary of the terms a report uses.

## When not to use

- A fact the reader needs to understand the conclusion: place it in a `report-section`.
- A finding, a recommendation, or a decision: these are always in the body.
- A table of 5 rows or fewer that supports one section: place it in that section.
- A page that is only a table: place the `table` on its own `document-page`.

## Content rules

1. The `heading` names the content: "Cost by project", "Data sources". It does not say "Additional information".
2. The `purpose` sentence reads "This appendix lists the monthly cost of all 212 service projects that support Section 3."
3. A table in an appendix has a caption that names the subject and the period: "Service cost by project, third quarter of 2026".
4. A table has at most 8 columns. A wider data set is split into 2 tables that repeat the first column.
5. Numeric columns are right-aligned, use tabular figures, and have the same number of decimals in every row.
6. Dates in tables are ISO dates: 2026-09-30.
7. An appendix never holds a finding, a recommendation, or a decision that the body lacks.
8. The glossary defines each term in one sentence, with no use of a term that the glossary does not define.
9. Each source entry names the system, the dataset, the person or team that owns it, and the date it was read: "Cloud Billing export, dataset billing_export, owned by the Example Company support team, read 2026-10-02."

## Accessibility

- 1.3.1 Info and relationships: each table has a header row, a caption, and row headers where a row has a name.
- 1.3.2 Meaningful sequence: the reading order matches the visual order. Tables are not images.
- 2.4.4 Link purpose: a reference reads "Appendix A, Cost by project".
- 1.4.4 Resize text: the PDF uses real text so a reader can enlarge it, and the document is also available as a spreadsheet when a table has more than 100 rows.
- 3.1.3 Unusual words: the glossary defines terms.
- ARIA pattern: None.

## Related items

- `document-page`: the sheet that holds the section.
- `report-section`: the body sections that refer to appendices.
- `findings-summary`: its full list of findings is an appendix.
- `table`, `numeric-cell`, `key-value-list`: the content.
- `table-of-contents`: lists the appendices.
