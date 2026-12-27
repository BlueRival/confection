## When to use

- Every numbered part of a report, such as "3 Cost by account" in the quarterly service cost report to account CTOs.
- Every part of a findings report that covers one topic, such as "2 Storage exposure" in a security findings report.
- A section of a memo or policy document that holds evidence, such as a table, a figure, or a list of figures.

## When not to use

- The one-page summary at the front of a report: use `executive-summary`.
- A count of findings by severity: use `findings-summary`.
- One action with an owner and a due date: use `recommendation-block`.
- A question that needs an approval: use `decision-request`.
- Supporting data placed after the body: use `appendix-section`.

## Content rules

1. The heading names the finding when there is one: "Cloud spend rose 8 percent in the third quarter of 2026". It names the topic when there is no finding: "Spend by account".
2. The conclusion is one sentence, at most 30 words, with the number that matters: "Account service spend was $1,284,600, which is $34,600 under the approved budget of $1,319,200."
3. The conclusion does not repeat the heading.
4. Each paragraph holds one topic. A paragraph is at most 5 lines at 468 pt width.
5. Name the period and the unit in every number: "Q3 2026", "USD", "projects".
6. The source line states the system, the dataset or report, and the date: "Source: Cloud Billing export, dataset billing_export, read 2026-10-02."
7. Write dates in prose as "October 2, 2026" and in tables and source lines as 2026-10-02.
8. A section has at most 1 `table` and 1 figure per subsection. Put further tables in an `appendix-section`.
9. The next step names an owner and a date through a `recommendation-block`. "Monitor the situation" is not a next step.
10. A section with nothing to report keeps its heading and states the fact in one sentence. It does not show a table with no rows.

## Accessibility

- 1.3.1 Info and relationships: the heading uses the heading style of the medium, in order, with no skipped level.
- 1.4.1 Use of color: the conclusion and the evidence carry meaning in text. Color only adds to them.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on white paper in color and in grayscale.
- 1.1.1 Non-text content: every figure has alt text that states its main finding, and a `table` with the same values follows it.
- 2.4.6 Headings and labels: the heading describes the section.
- ARIA pattern: None. In HTML email the section is a heading followed by content cells.

## Related items

- `executive-summary`, `findings-summary`, `recommendation-block`, `decision-request`, `appendix-section`: other parts of a report.
- `document-page`: the sheet that holds the section.
- `table`, `metric-strip`, `callout`, `figure-and-caption`: the evidence.
