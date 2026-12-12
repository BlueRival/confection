## When to use

- Name a table in the page: "Service workloads by account, October 2026".
- Add a note that applies to the whole table, such as the unit ("Amounts in US dollars") or the source ("Source: Cloud Billing export").

## When not to use

- A title with no table under it: use `section-heading` or `subheading`.
- A caption for a chart or an image: use `figure-and-caption`.
- A table whose name the surrounding heading already gives and that needs no note: use the `caption` part of `table`.

## Content rules

1. The title names the content and the period, in sentence case, with no final period. Good: "Service workloads by account, October 2026".
2. The note is one sentence and states the unit, the period, or the source. Good: "Amounts in US dollars. Source: Cloud Billing export."
3. Do not repeat the heading of the section in the title.

## Accessibility

- 1.3.1 Info and relationships: the `caption` element gives the table its accessible name, and the title and note are both part of that name.
- 1.4.3 Contrast (minimum): every text color meets 4.5:1 on `color.background.surface` and `color.background.canvas` in both modes.
- 1.4.4 Resize text and 1.4.10 Reflow: the content wraps and does not overflow at 320 CSS pixels and 200 percent text.
- ARIA pattern: none. Do not add `aria-label` to the table when a caption exists.

## Related items

- `table`: the table that the caption names. The `caption` and `caption-note` attributes of `table` draw it.
- `table-totals-row`: the closing row of the same table.
- `figure-and-caption`: the caption of a chart or an image.
