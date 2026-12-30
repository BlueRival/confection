## When to use

- A page lists 4 to 24 items that each need a title, a short description, and a link, such as account services, service projects, or guides.
- People browse by reading titles and descriptions, and compare few fields.

## When not to use

- People compare many fields across items, or sort and filter by several columns: use `data-table`.
- 1 to 3 cards: place `card` elements in a `grid`.
- The items are steps in a process: use `stepper`, or a `table` of the tasks with a status on each row.
- The list is longer than 24 items and needs paging: use `data-table` with `pagination`.

## Content rules

1. The count is a number and a plural noun: "6 projects". With 1 item the noun is singular.
2. A card title is the name of the item. A description is 1 or 2 sentences, at most 25 words.
3. Sort option labels name the key and the order: "Name, A to Z", "Monthly cost, high to low".
4. The empty message says why and what to do: "No projects to show. Request a project to start."
5. Use sentence case and no final period on titles and labels.

## Accessibility

- 1.3.1 Info and relationships: a list of cards. The sort select has a label.
- 1.4.1 Use of color: a status has text and a shape. The hover state changes the border and the underline.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the card surface in both modes.
- 2.4.4 Link purpose (in context): the link text is the card title.
- 2.4.7 Focus visible: the focus ring sits around the whole card and meets 3:1.
- 2.5.8 Target size (minimum): the whole card is the target.
- 4.1.3 Status messages: the count is a live region, so a sort or a new list is announced.
- ARIA pattern: None.

## Related items

- `card`: the card in each cell.
- `grid`: the layout primitive that the collection follows.
- `data-table`: for comparing many fields.
- `select`: the sort control.
- `filter-bar`: the filters that go above the collection.
