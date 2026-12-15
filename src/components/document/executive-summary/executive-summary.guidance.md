## When to use

- The first body page of any report longer than 4 pages, such as the quarterly service cost report to account CTOs.
- The first page of a security findings report that goes to an account director.
- A report that asks a leader for a decision.

## When not to use

- A report of 4 pages or fewer: open with the `conclusion` of the first `report-section`.
- A summary of findings by severity only: use `findings-summary`.
- A summary that sits inside one section: use the `conclusion` of that `report-section`.
- A one-page document that stands alone: use the `one-pager` layout.

## Content rules

1. The first sentence states the outcome or the decision: "Account service spend was $1,284,600 in the third quarter of 2026, which is 8.0 percent more than the second quarter and $34,600 under the approved budget."
2. The page holds at most 350 words, not counting the figures.
3. The `figures` show at most 4 numbers. Each has a label, a period, and a comparison: "Total spend, $1,284,600, up 8.0 percent since Q2 2026".
4. Each point holds one fact and one number. The first point is the most important, the last point the least.
5. The summary does not introduce a fact that no section supports.
6. Write the decision as a question that has a recommended answer: "Do you approve a 12-month commitment of $18,500 per month for Compute Engine?"
7. Do not use the words "we are pleased", "significant", or "robust". State the number.
8. Write "Executive summary" as the heading. Do not add a subtitle.
9. Spell out an acronym at its first use: "Northgate Clinic (NGC)".

## Accessibility

- 1.3.1 Info and relationships: the heading is a level 1 heading. The `figures` part is a table with a header row or a list, and each figure keeps its label next to its value.
- 1.4.1 Use of color: the direction of a change is written in words ("up 8.0 percent"). The arrow adds to the words.
- 1.4.3 Contrast (minimum): all text meets 4.5:1.
- 2.4.4 Link purpose: a reference reads "Section 3, Cost by account". The word "here" is never link text.
- 3.1.5 Reading level: the page is written for a reader with no knowledge of service billing terms.
- ARIA pattern: None.

## Related items

- `report-section`: the sections that the summary refers to.
- `decision-request`: the full request that the `decision` block repeats.
- `findings-summary`: the source of the figures in a security findings report.
- `document-page`, `stat-block`, `callout`: the parts. The `figures` part belongs to `document-page`.
- `cover-page`, `document-page`: the pages that hold the summary.
