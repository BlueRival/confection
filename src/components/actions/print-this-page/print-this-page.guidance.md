## When to use

- A content page that people print to keep or to bring to a meeting, such as a policy, a guide, a notice, or an availability summary.
- A receipt or confirmation page, such as a plan renewal confirmation with a reference number.
- A page with a form result that a visitor must show to someone else.

## When not to use

- Every page. Most pages do not need it, and the browser already prints with Ctrl+P or Cmd+P.
- Dashboards, tables that need scrolling, or interactive tools. They print poorly. Offer a PDF or a CSV download.
- A page with no print theme. The button makes a bad printout. Build the print theme first.
- A page that is sensitive and could be left in a shared printer queue, unless the service owner has decided it is allowed.

## Content rules

1. The label is "Print this page". Another label names what prints: "Print your confirmation".
2. Place it near the end of the content it prints, or in the page header actions of a receipt.
3. Do not add a second print button on the same page.
4. Show only the icon in a row of actions with no room for the text. Everywhere else show the text.
5. A receipt page states what prints: the reference number, the date, and the account name.

## Accessibility

- 2.1.1 Keyboard: the button works with Tab, Enter, and Space.
- 4.1.2 Name, role, value: it is a native button with the label as its name, also when only the icon shows.
- 2.5.8 Target size (minimum): every size is 32 px or taller.
- 1.4.3 Contrast (minimum): the label meets 4.5:1 in both modes.
- 1.1.1 Non-text content: the icon is decoration and is hidden from assistive technology.

## Related items

- `button`: the base button. This one has its settings `show`, `icon-start`, `label`, `variant` and `size`.
- `exit-this-page`: another page-level control for content pages.
- `link`: a plain link.
