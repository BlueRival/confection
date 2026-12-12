## When to use

- Build a component of your own that shows who holds a place, such as the owner of a slot or a place on a floor plan. This item is a framework: it gives the shapes, the states, and the token use, and the application adds its own colors, motion, and behavior.
- Name a participant inline in a legend or a sentence, with the `inline` variant.
- Mark a place in a `cell-grid`.

## When not to use

- A series in a chart legend: use `legend`.
- A count or a status on an item: use `badge` or `status-indicator`.
- A person's picture or initials: use `avatar`.
- A short label that names a category: use `tag`.

## Content rules

1. A `glyph` marker holds one letter or symbol.
2. A marker that is the only carrier of a fact has an accessible name that states the fact, such as "Reserved by Acme Retail".
3. A legend line names the participant in text next to the marker.

## Accessibility

- 1.4.1 Use of color: color never carries the meaning alone. A marker that is the only carrier of a fact has `role="img"` and an `aria-label`. A marker inside a named cell has `aria-hidden="true"`, and the cell's name states the fact. A legend names each participant in text.
- 1.4.11 Non-text contrast: the categorical colors meet 3:1 on the page background in both modes. An application that sets its own color checks this.
- 4.1.2 Name, role, value: `aria-current` marks the current marker.
- 2.3.3 Animation from interactions: `entering` has no motion under `prefers-reduced-motion: reduce`.
- ARIA pattern: none. A marker used as an image has `role="img"`.

## Related items

- `cell-grid`: the grid of cells that a marker is placed in.
- `legend`: a chart legend, with swatches for chart series.
- `badge`: a count or a status on an item.
