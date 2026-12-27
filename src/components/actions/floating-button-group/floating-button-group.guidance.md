## When to use

- A page has one action, or up to 5 of one kind, that people take far more often than any other, and the page is long enough to scroll its buttons out of view.
- A map, a picture or a drawing has controls that lie over it, such as "Zoom in" and "Zoom out". Set `anchor="parent"`.

## When not to use

- The page has room for the action in its heading, and people see it there: use `button`.
- There are more than 5 actions, or they are of different kinds: use `dropdown-menu` in the heading of the page.
- The action applies to one row or one card: place a `button` with only an icon there.
- The entries are the sections of the application: use `bottom-navigation`.
- An action deletes or cannot be undone. A button that is always under the thumb is pressed by mistake.

## Content rules

1. Use one group on a page. A map or a picture may have more, each in its own corner.
2. Name each action with a verb and a thing: "Add a project". Set `show="icon"` only for an icon that everyone knows, such as a plus sign.
3. Set `size="lg"` on a button that stands alone.
4. Set `collapsible` for 3 or more actions. The `label` says what they have in common: "Add to the project". Put the action that people take most often next to the button that shows them.
5. For a bottom corner, place the group last in the page. On a page that can be shorter than the window, make the container a column that fills the window: `display: flex; flex-direction: column; min-block-size: 100dvh`. For a top corner, place it first.
6. On a page with a `bottom-navigation`, place the group just before that bar and add two rules to the CSS of the page: `cf-floating-button-group { inset-block-end: 5.5rem }` and `cf-floating-button-group + cf-bottom-navigation { margin-block-start: 0 }`.

## Accessibility

- 2.1.1 Keyboard: each button is a stop of the Tab key. Enter and Space show the buttons of a collapsible group, and Escape hides them.
- 2.4.3 Focus order: the buttons follow the button that shows them, and the focus goes back to it when one is chosen or Escape is pressed.
- 2.4.11 Focus not obscured: give the page `scroll-padding-block-end: 6rem`, so a focused control scrolls to a place above the group.
- 2.5.8 Target size: a large button is at least 56 px in both directions here, and every other one keeps its size.
- 4.1.2 Name, role, value: the group has the `label` as its name. The button of a collapsible group says whether the others are shown.
- ARIA pattern: Disclosure (WAI-ARIA Authoring Practices) for a collapsible group.

## Related items

- `button`: the buttons inside, and an action in the flow of the page.
- `button-group`: buttons that belong together in the flow of the page, or joined inside this group.
- `dropdown-menu`: a list of actions in the flow of the page.
- `bottom-navigation`: the main sections at the same edge.
