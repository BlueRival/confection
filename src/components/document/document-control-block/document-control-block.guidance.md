## When to use

- Show the control facts of a policy, a standard, or a plan directly under its title.
- Let a reader see who owns a document, whether it is approved, and when it is reviewed next.

## When not to use

- The date, version, classification, and author on a report cover: the `meta` row of `document-title-block` holds them.
- The history of versions: use `revision-history-table`.
- Facts about a record in an application: use `key-value-list`.

## Content rules

1. The facts, in this order: Document ID, Version, Effective date, Owner, Approved by, Next review. A status document adds Status after Version.
2. The Document ID has the form "EXC-SVC-STD-007": account, team, document type, and a 3-digit number.
3. Write dates in prose: "November 16, 2026".
4. Owner and Approved by name a role, such as "Example Company support team lead".
5. A status is one of Draft, In review, Approved, or Retired.
6. Fill in every fact. Write "None" for a fact that does not apply.

## Accessibility

- 1.3.1 Info and relationships: a description list with one `dt` and one `dd` per fact.
- 1.4.1 Use of color: each status has a shape and a word. The color is a third cue.
- 1.4.3 Contrast (minimum): `color.text.secondary` meets 4.5:1 on `color.background.surface` in both modes. Shapes meet 3:1.
- 1.4.10 Reflow: the grid keeps 2 columns at 320 CSS pixels and values wrap.
- ARIA pattern: none.

## Related items

- `document-title-block`: the title above the control block.
- `revision-history-table`: the full list of versions.
- `key-value-list`: facts in an application.
- `policy-document`: the layout that places the block.
