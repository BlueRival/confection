## When to use

- A policy or a standard that staff must follow, such as the service project labeling standard.
- A procedure that has an owner, an approver, an effective date, and a review date.
- A document that other documents cite by clause number, such as "EXC-SVC-STD-007, clause 4.2".

## When not to use

- A report that presents findings: use `cover-page`, then `report-section` on `document-page` sheets.
- An announcement of a policy: use `memo-document`.
- A one-page summary of a policy: use `one-pager`.
- A set of instructions with no rule and no owner: write a how-to guide.

## Content rules

1. The Document ID has the form "EXC-SVC-STD-007": account, team, document type, and a 3-digit number.
2. The title names the subject: "Service project labeling standard". It has at most 10 words and no final period.
3. The Effective date and the Next review are prose dates: "November 16, 2026" and "November 16, 2027".
4. Owner names a role: "Example Company support team lead". Approved by names a role: "Example Company Chief Information Security Officer".
5. Each clause holds one rule in one sentence. Clause 4.1 reads "Every service project must have the labels account, workload, environment, cost-center, and owner-group."
6. Clause 2.3 defines the verbs: "Must" means the rule is required. "Should" means the rule is expected, and a team that does not follow it records the reason. "May" means the choice is the team's.
7. A clause names its subject: "Each project owner must", "The Example Company support team must".
8. A clause that has an exception cites it: "see clause 6.2".
9. A defined term in clause 3 is written in the same form in every clause.
10. The `revision history` columns are Version, Date, Change, and Approved by. Dates are ISO dates: 2026-10-30.
11. A policy of more than 6 pages has a `table-of-contents` after page 1.

## Accessibility

- 1.1.1 Non-text content: the lockup has alt text. The band is decorative.
- 1.3.1 Info and relationships: section headings use heading styles. Clause numbers come from list numbering so assistive technology announces them with the clause.
- 1.3.2 Meaningful sequence: reading order is the title block, sections 1 to 8, and the revision history.
- 1.4.3 Contrast (minimum): all text meets 4.5:1. Clause numbers in `color.text.brand` meet 4.5:1 on white.
- 2.4.2 Page titled: the document title property equals the policy title, and the Document ID is in the document subject property.
- 2.4.4 Link purpose: a cross-reference reads "clause 4.2".
- 3.1.1 Language of page: the document language is `en-US`.
- 3.1.3 Unusual words: clause 3 defines terms.
- ARIA pattern: None.

## Related items

- `document-title-block`: the title block, with 2 extra facts for policy documents.
- `running-header-and-footer`, `page-number`: the page furniture.
- `table-of-contents`: for a long policy.
- `table`: the revision history.
- `ordered-list`: the clauses in HTML.
- `memo-document`: the usual announcement of a new version.
