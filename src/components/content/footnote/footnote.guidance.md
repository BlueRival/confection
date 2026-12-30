## When to use

- Define how a figure was measured, such as spend or availability.
- Cite a source for a statement that would slow the sentence down.
- Add a date or an exception that applies to one sentence only.

## When not to use

- The information is needed to understand the sentence: put it in the sentence.
- The note is a single source for a whole chart or table: write one line in `caption-text` under it.
- The note is a warning: use `callout` with the type `warning`.

## Content rules

1. Number the marks in the order they appear on the page, starting at 1.
2. Put the mark after the punctuation of the phrase it explains.
3. Write each note as a full sentence with a final period.
4. The mark has an accessible name, such as "Footnote 1".
5. The backlink has hidden text, such as "Back to reference 1".

## Accessibility

- 1.3.1 Info and relationships: the notes are an ordered list in a section with a heading. The `heading-level` setting (1 to 6, default 2) gives the heading the level that fits the page outline. Each item is a list item.
- 2.4.4 Link purpose: the mark and the backlink have text names that state the target.
- 2.5.8 Target size (minimum): the mark is inline in a sentence and the backlink is inline in the note, so both are exempt.
- 1.4.1 Use of color: the target note is shown with a surface and a bar, and the reader also arrives at it by moving focus.
- ARIA pattern: none.

## Related items

- `caption-text`: one source for a whole block.
- `caption-text`: the text style of the note.
- `ordered-list`: the list structure the notes follow.
