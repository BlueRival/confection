## When to use

- The opening section of a security findings report, such as the October 2026 Security Command Center report for the accounts on the service platform.
- A compliance, audit, or vulnerability report that groups items by severity.
- The `figures` of an `executive-summary` in a findings report.

## When not to use

- One finding with its fix: use `recommendation-block`.
- A trend over many months: use a line chart in a `report-section`.
- A list of every finding: use a `table` in an `appendix-section`.
- Counts that have no severity, such as projects by account: use `metric-strip`.

## Content rules

1. The `scope` line names the data source, the number of projects, the accounts, and the period.
2. A severity label is a word: "Critical", "High", "Medium", "Low". A color or an icon alone never labels a row.
3. Column names are 1 to 3 words: "Findings", "Overdue", "Fix target". The change column names the previous period.
4. A finding in `top findings` has a plain name: "Cloud Storage bucket allows public access". Do not use the scanner's rule code as the name. Put the code in the ID column: "SEC-2026-1042".
5. The project column holds the service project ID: "storefront-portal-prod".
6. The owner column holds a team: "application team".
7. The `note` states the most important change in one sentence: "Critical findings fell from 5 to 3, and 1 of the 3 is past its 7-day target."
8. When the total is 0, replace the table with one sentence: "No findings were open on October 31, 2026."
9. Write the age in days: "21 days".

## Accessibility

- 1.4.1 Use of color: every severity has a word and a shape in addition to its color. A grayscale print loses nothing.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 on its surface. The Critical label uses white text on the solid error fill.
- 1.4.11 Non-text contrast: chart bars and severity marks meet 3:1 against white.
- 1.3.1 Info and relationships: the severity table has a header row, `scope="col"` on column headers, and `scope="row"` on the severity cell.
- 1.1.1 Non-text content: the chart has alt text that states the main finding, such as "Critical and High findings fell by 7 in October 2026", and the severity table is its data table.
- ARIA pattern: None.

## Related items

- `executive-summary`: uses the `total` and the severity counts as its figures.
- `report-section`: holds the findings summary as evidence.
- `recommendation-block`: the fix for a finding.
- `table`, `numeric-cell`, `stat-block`, `status-pill`, `callout`: the parts.
