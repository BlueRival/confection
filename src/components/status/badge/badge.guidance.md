## When to use

- Show a count next to a heading or a navigation item, such as 47 open findings.
- Show a short state of a record in a list, such as "Read only" or "Approved".
- Show a lifecycle stage such as "In review" with the neutral variant.
- Mark a feature as "Beta" or "New".

## When not to use

- The health of a system, which needs a leading shape: use `status-pill`.
- A category of an item, such as a service or an account: use `tag`.
- A message that needs a sentence: use a callout.
- A removable or selectable filter: use a chip component.

## Content rules

1. A badge holds a number or 1 to 2 words in sentence case, with no final period.
2. A count above 99 reads "99+". The accessible name states the full count where it matters.
3. The word names the state: "Approved", "Blocked", "Expiring". Do not use "OK" or "Bad".
4. Show only the number when the element that the badge sits on already names what is counted.
5. Use the same variant for the same state everywhere.

## Accessibility

- 1.4.1 Use of color: the badge always contains text, so the state never depends on color alone. A count badge next to a heading is read as part of the heading.
- 1.4.3 Contrast (minimum): every text and background pair meets 4.5:1 in both modes, as the status tokens require.
- 1.4.4 Resize text: the badge grows with its text.
- ARIA pattern: none. Add visually hidden text when a bare number needs a unit, such as "47 open findings".

## Related items

- `status-pill`: the health of a system, with a leading shape.
- `tag`: a category label.
- `status-dot`: a status mark with no text.
