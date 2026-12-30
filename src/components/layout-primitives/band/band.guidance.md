## When to use

- The bar of a header or a footer, a hero, or a strip between two parts of a page: a background across the whole width.
- A bar in the brand color: the brand kind. Text, links, the focus ring and secondary buttons inside it take the colors for a brand surface.
- Put a `container` inside the band, so its content lines up with the content of the page.

## When not to use

- A box inside the content, with a border and corners: use `card`.
- A message to the person: use `alert-banner`.
- Only the thin line in the brand colors: use `divider` with the brand kind.

## Content rules

- A band holds the room above and below its content: tight for a bar, loose for a hero.
- `cf-band--sticky` keeps the bar of a header at the top of the window while the page moves. On a screen narrower than 480 pixels it moves with the page. Put the band directly in the page: it stays only within the element that holds it.
- `cf-band--canvas` has the background of the page. Use it for the main content between a header and a footer.
- In a brand band use the secondary or the tertiary button, and the `on-brand` kind of `primary-navigation`.
- Text in a brand band takes the color of the band, whichever text style it has.

## Accessibility

- 1.4.3 Contrast: the brand kind takes its text color from the token for text on the brand color.
- 2.4.11 Focus not obscured: a page with a sticky band stops below it when a link goes to a place in the page.
- The band has no role. Use it on the element with the meaning: `header`, `footer`, `section`.
- ARIA pattern: none.

## Related items

- `container`, `divider`, `cluster`.
- `side-navigation`, `in-page-navigation`: menus that stay in view below a sticky band.
