## When to use

- Place 1 app header at the top of every company application and every multi-page company service.
- Use the default variant for customer-facing services and the `light` variant for internal tools that want less color.

## When not to use

- A page of an editorial or informational site with only a title and a few links: use `page-header-block`.
- The navigation links of one section: use `side-navigation`.
- The identity statement at the foot of a page: use `site-identifier` through `app-footer`.
- The title of a document: use `document-title-block`.

## Content rules

1. The service name names what the user does or uses, such as "Example Company Services". It is not the account name.
2. The account name is the full legal name, such as "Example Company". No acronym alone.
3. Use at most 6 navigation items. Name each with a noun in sentence case.
4. Action buttons at narrow show an icon with an accessible name. Name the action, such as "Help".

## Accessibility

- 1.4.3 Contrast (minimum): `color.text.on-brand` on `color.background.brand` meets 4.5:1 in both modes.
- 1.4.11 Non-text contrast: the on-brand focus ring meets 3:1 against the navy bar.
- 2.1.1 Keyboard: Tab moves through the menu button, the home link, the navigation, the search field, and the actions, in that order. Enter activates the focused button or link, and Space activates the menu button. Escape closes the open navigation panel and returns focus to the menu button.
- 2.4.7 Focus visible: all controls show a focus ring.
- 2.5.8 Target size (minimum): the menu button is 44 px and each action is 40 px.
- 4.1.2 Name, role, value: the menu button exposes its name and `aria-expanded`.
- 1.4.10 Reflow: the header reflows to 320 CSS pixels with no two-dimensional scrolling.
- ARIA pattern: Disclosure Navigation (WAI-ARIA Authoring Practices) for the menu button and panel. The header is a `header` element, and the navigation inside it is a `nav` landmark with its own name.

## Related items

- `link` with `variant="skip"`: comes before the banner and the header. `app-shell` brings it.
- `primary-navigation`: fills the navigation slot, with `variant="on-brand"` on the navy bar.
- `side-navigation`: the navigation for one section, below the header.
- `app-footer`: the matching bottom of the page.
- `divider`, `site-identifier`: parts the header and footer reuse.
- `button`, `text-input`: fill the actions and search slots.
