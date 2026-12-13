## When to use

- Show the facts about one subject, such as a project's owner, billing account, and go-live date.
- Show the details of a record next to the page that links to it.
- Show a few short facts in one row, such as the status, owner, and update date under a title.

## When not to use

- A comparison of many subjects across the same fields: use `table`.
- A single number with its label: use `stat-block`.
- Items with no labels: use `unordered-list`.
- Terms and their definitions in a glossary: use the glossary page.

## Content rules

1. The key names the field in sentence case, with no colon: "Billing account".
2. The value states the fact. A missing value reads "Not set".
3. Values hold 1 line of text where possible. A long value wraps and does not truncate.
4. Rows are in descending order of importance, with the most important first.
5. Values with units name the unit: "3.5 hours", "$412K".

## Accessibility

- 1.3.1 Info and relationships: the list is a `dl` element with `dt` and `dd` children, which assistive technology reads as terms and descriptions.
- 1.3.2 Meaningful sequence: the key comes before its value in source order and in the visual order.
- 1.4.3 Contrast (minimum): key and value colors meet 4.5:1 on `color.background.canvas` and `color.background.surface` in both modes.
- 1.4.10 Reflow: the 2 columns collapse to 1 at the `narrow` range, so nothing scrolls sideways at 320 CSS pixels.
- ARIA pattern: none.

## Related items

- `stat-block`: one important number with its label.
- `table`: many subjects across the same fields.
- `card`: holds a key-value list in its body.
