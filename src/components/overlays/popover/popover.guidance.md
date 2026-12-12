## When to use

- Show a small form or a few controls next to the control that opens them, such as the filter for one table column.
- Show supporting details with a link or a button, such as who owns "storefront-prod" and how to contact them.
- Hold a short set of related actions that need explanation, which a menu cannot show.

## When not to use

- The content is a list of actions: use `dropdown-menu`.
- The content is a single short label with no controls: use `tooltip`.
- The user must respond before continuing: use `modal-dialog` or `confirmation-dialog`.
- The content is long or has more than about 5 controls: use `drawer` or a page.
- The message reports a result: use `toast` or `alert-banner`.

## Content rules

1. Write the heading as the subject: "Filter by account", "Project owner". Do not write "Popover" or "Details".
2. Keep the content to what fits without scrolling at 390 px wide. A popover that scrolls should be a `drawer`.
3. Start action labels with a verb: "Apply filter", "Copy project ID".
4. Use sentence case and no final period in the heading and the buttons.
5. Do not put the only way to complete a task inside a popover that closes on its own.

## Accessibility

- 1.4.13 Content on hover or focus: the popover opens on activation only, stays until dismissed, and Escape dismisses it.
- 2.1.1 Keyboard: every function works with the keyboard.
- 2.1.2 No keyboard trap: focus is not trapped. Escape and Tab leave the panel.
- 2.4.3 Focus order: focus moves into the panel on open. The panel follows the trigger in reading order.
- 2.4.7 Focus visible: every control and the panel show the focus ring.
- 1.4.10 Reflow: the panel fits a 320 px window with no horizontal scrolling.
- 1.4.3 Contrast (minimum): text meets 4.5:1 on the surface and the footer in both modes.
- 2.5.8 Target size (minimum): the trigger and the close button are at least 40 px by 40 px.
- 4.1.2 Name, role, value: role `dialog` named by the heading or the `label`, and `aria-expanded` on the trigger.
- ARIA pattern: Dialog (Non-Modal) (WAI-ARIA Authoring Practices).

## Related items

- `dropdown-menu`: a floating list of actions.
- `onboarding-tour`: a sequence of popover-like tips.
- `drawer`: a side panel for longer content.
- `modal-dialog`: a window that blocks the page.
- `button`: the usual trigger and the footer actions.
