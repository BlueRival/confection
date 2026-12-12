## When to use

- The next step at the end of a `report-section`, such as "Delete 14 unattached disks in the sandbox projects".
- The fix for a finding in a security findings report.
- A list of numbered recommendations at the end of a report.

## When not to use

- A choice between options that needs an approval: use `decision-request`.
- A fact the reader needs to know: use `callout`.
- A step in a procedure the reader follows once: use an ordered list.
- A task that already has a ticket and needs tracking: link to the ticket in the block. Do not copy its status.

## Content rules

1. The action starts with a verb in the imperative: "Delete", "Rotate", "Approve", "Move". It does not start with "Consider" or "Evaluate".
2. The action names the exact object: the project, the bucket, the role, or the ticket.
3. The action is one sentence of at most 25 words.
4. The reason states a number: a count, a cost, an age, or a deadline.
5. The owner is a team or a role, such as "application team" or "Example Company support team". It is not a person's name.
6. The due date is one date. A phrase such as "as soon as possible" is never a due date.
7. The effect is a figure: "saves $4,100 per month", "closes 3 High findings".
8. The words "should", "might", and "could" do not appear in `action`.
9. A report with more than 5 recommendations has a summary table, and the recommendations are in the list variant.

## Accessibility

- 1.3.1 Info and relationships: facts are a description list or a table with labels. The block is not a layout table.
- 1.4.1 Use of color: priority is a word. The brand color only decorates.
- 1.4.3 Contrast (minimum): the action and the facts meet 4.5:1 on the brand tint surface.
- 2.4.4 Link purpose: a `reference` link reads "Finding SEC-2026-1042" or "Section 3, Cost by account".
- 4.1.3 Status messages: not applicable, because the block is static content. In email it has no live region.
- ARIA pattern: `role="note"` on the single variant in HTML. The block is labelled by its `action`.

## Related items

- `report-section`: holds the block as its next step.
- `executive-summary`: holds the summary table of all recommendations.
- `decision-request`: used when the action needs an approval.
- `findings-summary`: the findings the actions close.
- `callout`: the brand variant is the surface of the single variant.
