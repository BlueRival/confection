## When to use

- Show the details of a table row without leaving the table, such as one finding for "storefront-prod".
- Hold a set of filters for a list, with Apply and Clear actions in the footer.
- Show content that is too long for a `popover` and does not need a separate page.

## When not to use

- The task is short and needs the user's full attention: use `modal-dialog`.
- The user must confirm one action: use `confirmation-dialog`.
- The content is a few controls next to one control: use `popover`.
- The content is the main navigation of the site: use `side-navigation`.
- The content is a task of several steps: use a page.

## Content rules

1. Write the heading as the subject: "Finding 2026-0412", "Filter findings". Do not write "Drawer" or "Details".
2. Start footer button labels with a verb and name the result: "Apply filters", "Save changes".
3. Put the main action last in reading order, at the inline end. Put Clear or Cancel before it.
4. Use sentence case and no final period in the heading and the buttons.
5. Keep the content to one subject. If it needs more than 3 screens at 390 px wide, use a page.

## Accessibility

- 2.1.2 No keyboard trap: Escape and the close button leave the drawer.
- 2.4.3 Focus order: focus moves into the drawer on open and returns to the opener on close.
- 2.4.7 Focus visible: every control, the heading, and a scrolling body show the focus ring.
- 1.4.10 Reflow: the panel fills the screen in the narrow range and the body scrolls, with no horizontal scrolling at 320 px.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the surface and the footer in both modes.
- 2.3.3 Animation from interactions: with reduced motion the slide and the fade do not play.
- 2.5.8 Target size (minimum): the close button is 40 px by 40 px.
- 4.1.2 Name, role, value: the dialog role with `aria-modal`, named by the heading.
- ARIA pattern: Dialog (Modal) (WAI-ARIA Authoring Practices).

## Related items

- `modal-dialog`: a centered window for a short task.
- `popover`: a small panel next to one control.
- `confirmation-dialog`: asks the user to confirm one action.
- `button`: opens the drawer and holds its actions.
- `data-table`: rows whose details open in a drawer.
