## When to use

- List 3 or more parallel items, such as the accounts in a program or the requirements for a service.
- List short facts that a reader scans, such as the checks a pipeline runs.

## When not to use

- Items that happen in order: use `ordered-list`.
- Steps with a title and detail for each: use `process-list`.
- Links to related pages: use `link-list`.
- Pairs of labels and values: use `key-value-list`.
- Two items or fewer: write a sentence in a `paragraph`.

## Content rules

1. A list has 3 or more items. Items are in descending order of importance, with the most important first.
2. Items are parallel: all noun phrases or all sentences.
3. An item that is a full sentence ends with a period. An item that is a phrase has no final period.
4. A list is no more than 3 levels deep. A nested list may be of the other kind: steps inside a bullet, or bullets inside a step.
5. An introductory sentence ending in a colon sits before the list, in a `paragraph`.
6. Without `markers`, the levels have a square, a circle and a dot. Set `markers` when the marker says something, such as `check` for a list of finished work.

## Accessibility

- 1.3.1 Info and relationships: the list is a real `ul` element, and the `li` elements between the tags are its items, so assistive technology announces the item count.
- The plain variant removes the markers. Some screen readers stop announcing a list with no markers, so the plain variant sets `role="list"` on the `ul` element.
- 1.4.3 Contrast (minimum) and 1.4.11 Non-text contrast: markers use `color.text.brand`, which meets 4.5:1 in both modes.
- An icon as the marker is decoration and is not read aloud. The items stay a list, with their count.
- ARIA pattern: none.

## Related items

- `body-text`: the text style of the list.
- `ordered-list`: the list for items in sequence.
- `process-list`: numbered steps with a title and detail.
- `link-list`: a list of links to related pages.
