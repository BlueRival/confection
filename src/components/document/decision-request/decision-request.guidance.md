## When to use

- A report or memo that needs an approval, such as a request to commit $18,500 per month to a 12-month Compute Engine discount.
- A choice between 2 or 3 options with different costs or risks.
- The `decision` block of an `executive-summary`.

## When not to use

- One action that needs no approval: use `recommendation-block`.
- A choice that the reader makes alone in an application: use a form layout.
- A fact the reader needs to know: use `callout`.
- More than 3 options: reduce them to the 3 that remain after screening, and list the others in an `appendix-section`.

## Content rules

1. The question is one sentence that ends with a question mark: "Do you approve a 12-month Compute Engine commitment of $18,500 per month?"
2. The date reads "Decision needed by November 20, 2026". The reason follows in `context`: "The current discount price ends on November 30, 2026."
3. Each option has a name that starts with a letter: "A. Commit for 12 months".
4. Cost is a dollar figure with the period: "$222,000 over 12 months".
5. Risk is a figure or one of High, Medium, or Low with a reason in the same cell.
6. The recommendation reads "Example Company recommends option A, because it saves about $61,000 and carries the lowest risk."
7. The no-decision sentence states a consequence with a date: "If no decision is made by November 20, 2026, the discount price ends and Example Company pays on-demand prices."
8. The `approval` lines read: Decision (Approve / Decline), Name, Title, Date. Each line is at least 36 pt tall.
9. Do not argue for a rejected option in the block. Put the analysis in a `report-section`.
10. Do not use more than 3 options.

## Accessibility

- 1.3.1 Info and relationships: the `options` table has a header row and one row header per option.
- 1.4.1 Use of color: the recommended option is marked with the word "Recommended" and a bold row header.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on the brand tint surface.
- 3.3.2 Labels or instructions: the `approval` lines have printed labels, and the line for each is large enough to write on.
- 2.4.6 Headings and labels: the eyebrow and the question describe the purpose of the block.
- ARIA pattern: None. In HTML the block is a `section` labelled by the question.

## Related items

- `executive-summary`: holds the Short variant.
- `recommendation-block`: used when no approval is needed.
- `report-section`: holds the analysis behind the options.
- `memo-document`: a memo is the usual home of a full request.
- `table`, `callout`: the parts.
