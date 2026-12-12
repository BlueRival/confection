## When to use

- Show who starts a flow, such as booking staff or shoppers.
- Show a group of people, such as the Example Company support team.

## When not to use

- A program that acts on its own: use `service-node`.
- A lane owner in a process: use `swimlane`.

## Content rules

1. The label is a role in the plural or singular: "Booking staff". Do not use a person's name.
2. The detail names the account: "Northgate Clinic".

## Accessibility

- 1.1.1 Non-text content: the drawing has `role="img"` and an `aria-label` that summarizes it, and a text description follows it.
- 1.4.1 Use of color: the meaning of the element is carried by its shape, its line style, and its text label. Color never carries it alone.
- 1.4.11 Non-text contrast: lines that carry meaning meet 3:1 against `color.background.canvas` in both modes. Node borders use `color.border.strong`, which meets 3:1 against the canvas in both modes.
- 1.4.3 Contrast (minimum): label text meets 4.5:1 in both modes.
- ARIA pattern: none. The element is part of a static drawing.

## Related items

- `service-node`: a system rather than a person.
- `swimlane`: a band that groups steps by owner.
- `icon`: the person icon.
