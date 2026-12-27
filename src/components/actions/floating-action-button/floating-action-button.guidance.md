## When to use

- A page has one action that people take far more often than any other, and the page is long enough to scroll its buttons out of view.

## When not to use

- The page has room for the action in its heading, and people see it there: use `button`.
- The button would open 2 to 5 related actions: use `speed-dial`.
- The action applies to one row or one card: place a `button` with only an icon there.
- The action deletes or cannot be undone. A button that is always under the thumb is pressed by mistake.

## Content rules

1. Use one on a page.
2. Name the action with a verb and a thing: "Add a project".
3. Set `extended` when the icon alone does not say what the button does. Only a few icons do, such as a plus sign.
4. Place it last in the page. On a page that can be shorter than the window, make the container a column that fills the window: `display: flex; flex-direction: column; min-block-size: 100dvh`.
5. On a page with a `bottom-navigation`, place it just before that bar and add two rules to the CSS of the page: `cf-floating-action-button { inset-block-end: 5.5rem }` and `cf-floating-action-button + cf-bottom-navigation { margin-block-start: 0 }`.
6. Leave it out when the action is not available. It has no disabled state.

## Accessibility

- 1.1.1 Non-text content: the icon is hidden from a screen reader, and the label is the name of the button.
- 2.1.1 Keyboard: it is a native button or link, the last stop of the page. Offer the same action near the top too when the page has many controls.
- 2.4.11 Focus not obscured: give the page `scroll-padding-block-end: 6rem`, so a focused control scrolls to a place above the button.
- 2.5.8 Target size: the button is at least 56 px in both directions.

## Related items

- `button`: an action in the flow of the page.
- `button`: a small action, which can show only its icon.
- `speed-dial`: a floating button that opens a few actions.
- `bottom-navigation`: the main sections at the same edge.
