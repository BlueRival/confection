## When to use

- Number the sections of a report, a guide, or a policy document, such as "3" and "3.1".
- Number the clauses of a policy so that a reader can cite "clause 4.2".

## When not to use

- The steps of a procedure: use `ordered-list`.
- The page of a document: use `page-number`.
- Numbers for the slides of a deck: use `slide-number`.
- A heading in a document that nobody cites: leave the number out.

## Content rules

1. Number level 1 as "3", level 2 as "3.1", and level 3 as "3.1.1". Use at most 3 levels.
2. Write no final period after the number.
3. Let the medium generate the numbers from the outline. Do not type them in a word processor.
4. A cross-reference names the number: "see clause 4.2".
5. The Executive summary and the appendices keep no section number. An appendix uses a letter, such as "Appendix A".

## Accessibility

- 1.3.1 Info and relationships: in HTML the number is text inside the heading, so a screen reader reads "3.1 Spend by project". In a word processor the number is part of the list numbering and the heading style.
- 1.4.3 Contrast (minimum): `color.text.brand` meets 4.5:1 on `color.background.surface` in both modes.
- 1.4.1 Use of color: the number is text. The brand color only supports it.
- ARIA pattern: none.

## Related items

- `heading`: the text style of the heading that holds the number.
- `table-of-contents`: lists each number with its title.
- `ordered-list`: numbers steps, not sections.
- `policy-document`: an example that numbers its clauses with an `ordered-list`.
