## When to use

- Space the parts of a page section, a card body, or a form evenly from top to bottom.
- Create a container, so the items inside respond to the stack width.

## When not to use

- Children placed side by side that wrap: use `cluster`.
- Children in 2 or more columns: use `grid`.
- The outer page width and margins: use `container`.

## Content rules

1. A stack is a container (`container-type: inline-size`), so its width comes from its parent, never from its content. A stack placed directly inside a flex row, such as a `cluster`, has no width of its own and collapses to 0. Inside a row, give the stack a width (a `grid` cell, or a flex basis set by the row's own item) or use a plain block.

## Accessibility

- 1.3.2 Meaningful sequence: the visual order equals the source order. The stack never reorders children.
- ARIA pattern: none.

## Related items

- `cluster`, `grid`, `container`.
