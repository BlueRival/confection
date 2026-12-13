## When to use

- Show who owns a project, who wrote a comment, or who is assigned to a task.
- Show the signed-in user in the application header.
- Stand beside a name in a list of people, so the reader scans the list faster.

## When not to use

- A logo for an account or a service: use `image`. This system draws no logo.
- An icon that stands for a thing: use `icon`.
- A count or a state: use `badge`.
- Several people in one place: use `avatar-group`.
- A control that opens an account menu: use a `button` that contains the avatar.

## Content rules

1. Use the initials of the person's display name: "Maria Santos" gives "MS". A single name gives 1 letter.
2. Show the name next to the avatar whenever there is room. Set `decorative`, so the avatar is hidden from assistive technology.
3. Use a photo only when the person supplied it, with its address in `src`. Never use a stock photograph or a generated face.
4. Set `name` for a photo too. It is what a screen reader says, and its initials show when the photo does not load.

## Accessibility

- 1.1.1 Non-text content: an avatar with no name beside it has `role="img"` and an `aria-label` with the person's name, which is the `name` attribute. An avatar with the name beside it is `decorative` and has `aria-hidden="true"`.
- 1.4.3 Contrast (minimum): the initials meet 4.5:1 on the circle in both modes.
- 1.4.1 Use of color: the initials, not the color, identify the person.
- 2.5.8 Target size (minimum): an avatar that is a control sits inside a button of at least 24 by 24 CSS pixels.
- ARIA pattern: none.

## Related items

- `avatar-group`: several people in one row.
- `image`: a picture or a logo.
- `icon`: an interface icon.
- `label-text`: the style of a name beside an avatar.
- `cluster`: lays out an avatar and a name in a row.
