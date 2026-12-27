## When to use

- Announce planned maintenance, a changed deadline, or a service-wide problem, at the top of the page content.
- Report a company emergency that affects a service the user depends on.
- Show a result that applies to the whole page, such as a completed migration.

## When not to use

- The message is about one section of a page or one form: use `callout`, `warning-callout`, or `error-callout`.
- The message is about one field: use `inline-validation-message`.
- The message reports an action the user just took and then goes away: use `toast`.
- The page has several form errors: use `error-summary`.
- The message needs a decision before the user can continue: use `modal-dialog`.

## Content rules

1. Write the heading as a statement of fact: "Scheduled maintenance Saturday, November 14, 2026, 6:00 to 9:00 a.m. UTC".
2. Put the date, the time, and the time zone in the heading or the first sentence.
3. State what is affected and what is not affected. Use 1 or 2 sentences.
4. Name the action with a verb: "Read the maintenance notice", "Renew certificate".
5. Use sentence case and plain language. Do not use exclamation marks.
6. Use the emergency variant only for a company emergency. Use error for every other blocking problem.
7. Set `edge-to-edge` for a banner that runs from one edge of the window to the other, such as one above the header. Everywhere else the banner is a box with the corners of the brand.

## Accessibility

- 1.4.3 Contrast (minimum): heading, body, and links meet 4.5:1 on every variant in both modes.
- 1.4.1 Use of color: each variant has its own icon shape and a hidden text label ("Information", "Success", "Warning", "Error", "Emergency") that screen readers read first.
- 1.4.11 Non-text contrast: the icon and the close button meet 3:1 against the surface.
- 2.1.1 Keyboard: every action and the close button work with Tab, Enter, and Space.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the surface. Emergency uses the text color for the ring.
- 2.5.8 Target size (minimum): the close button is 32 px by 32 px.
- 4.1.3 Status messages: role `status` for a banner present at load, role `alert` for a banner that appears later.
- ARIA pattern: Alert (WAI-ARIA Authoring Practices), used only for the `live` setting.

## Related items

- `callout`, `warning-callout`, `error-callout`: the same family, for a section of a page.
- `toast`: a message about an action that just happened.
- `error-summary`: the list of errors on a form page.
- `button`, `link`: the actions inside the banner.
