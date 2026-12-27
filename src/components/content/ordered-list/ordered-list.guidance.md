## When to use

- Show steps that a reader performs in order, such as the commands to run to deploy a change.
- Show a ranking, such as the 5 most expensive projects in descending order of cost.
- Show items that other text refers to by number.

## When not to use

- Items with no sequence: use `unordered-list`.
- Steps with a title and detail for each: use `process-list`.
- Many numbered rows with several values each: use `table`.

## Content rules

1. A list has 3 or more items. The order is the sequence. Do not reorder items for emphasis.
2. A step starts with a verb in the imperative: "Run `terraform init`."
3. Each step states 1 action and names the exact command, file, or button.
4. A list is no more than 3 levels deep. A nested list may be of the other kind: steps inside a bullet, or bullets inside a step.
5. Without `markers`, ordered lists inside each other have the numbers 1, a and i. Set `markers` when other text refers to an item in another style, such as "section II, item B".

## Accessibility

- 1.3.1 Info and relationships: the list is a real `ol` element, and the `li` elements between the tags are its items. The numbers come from the browser, so assistive technology announces the position.
- 1.3.2 Meaningful sequence: source order equals the numbered order.
- The plain variant removes the numbers. Some screen readers stop announcing a list with no markers, so the plain variant sets `role="list"` on the `ol` element.
- 1.4.3 Contrast (minimum): markers use `color.text.brand`, which meets 4.5:1 in both modes.
- ARIA pattern: none.

## Related items

- `body-text`: the text style of the list.
- `unordered-list`: the list for items with no sequence.
- `process-list`: numbered steps with a title and detail.
