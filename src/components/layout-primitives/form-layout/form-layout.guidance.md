## When to use

- A form on a wide page has short fields that belong together, such as a city and a postal code, or a first and a last name.
- Fields of different widths line up in one set of columns, such as a card number beside its expiry date.

## When not to use

- A form with one field on each line: that is the usual form, and `form-page` gives it. People finish it faster than a form in columns.
- A postal address in the United States: use `address-entry`, which has this layout in it.
- Cards or figures in columns: use `grid`.
- Two fields that are one answer, such as a start and an end: use the `row` slot of `fieldset`.

## Content rules

1. Fields on one line belong together. Never put two unrelated questions side by side to save space.
2. The width of a field says how long its answer is: a postal code takes fewer columns than a street.
3. Put the fields in the order in which people answer them. The layout never changes that order.
4. Keep labels short enough for one line in the columns they have.

## Accessibility

- 1.3.2 Meaningful sequence and 2.4.3 Focus order: the fields are drawn in the order in which they stand in the page. No field moves up into space that an earlier one left empty.
- 1.4.10 Reflow: in a narrow window, and at 400 percent zoom, the fields go one under the other. Nothing scrolls to the side.
- 1.3.1 Info and relationships: the layout adds no role. A group of fields with one question needs a `fieldset`.
- ARIA pattern: none.

## Related items

- `form-page`: the page around a form.
- `fieldset`: a legend for fields that answer one question.
- `address-entry`: an address with this layout.
- `grid`: equal columns for content that is no form.
