## When to use

- List the 3 to 6 parts of a presentation as rows of a slide, as in the example "Agenda slide".
- Repeat the agenda before a section, with the current row marked.

## When not to use

- The steps of a procedure: use `ordered-list`.
- The sections of a printed document: use `table-of-contents`.
- A step in a form: use `multi-step-form`.

## Content rules

1. A slide has 3 to 6 rows.
2. The title is the same text as the section slide title that follows.
3. The duration reads "10 min". The durations add up to the length of the meeting.
4. Number the rows 1 to 6.
5. Only one row is current.

## Accessibility

- 1.3.1 Info and relationships: the rows are an ordered list. The current row has `aria-current="step"`.
- 1.4.1 Use of color: the current row has the words "Current section", a bar, and a bold title.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on `color.background.surface`, and `color.text.on-brand` meets 4.5:1 on `color.background.brand`, in both modes.
- ARIA pattern: none.

## Related items

- The example "Agenda slide": the layout that places 3 to 6 rows.
- `eyebrow-label`: repeats the section name.
- `ordered-list`: the list the rows sit in.
