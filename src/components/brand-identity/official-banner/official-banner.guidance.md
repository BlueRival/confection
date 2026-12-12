## When to use

- Place 1 banner at the top of every public Example Company web page, above the app header.
- Keep it on pages that ask visitors to sign in or to enter personal information or payment details. Fake sign-in pages are a common attack on any company with customer accounts.

## When not to use

- The foot of the page: use `site-identifier`, which carries the same statement with the required links.
- A notice about an outage or an event: use `callout`.
- An internal tool that is not public: the banner is optional there.

## Content rules

1. The statement is exactly "An official company website".
2. The toggle text is exactly "Here's how you know".
3. Use plain language. Name the domain example.com and the lock icon. Spell out what the visitor does.
4. Use sentence case. Item headings have no final period.

## Accessibility

- 1.3.1 Info and relationships: the `section` has the accessible name "Official Example Company website".
- 2.1.1 Keyboard: the native `summary` opens and closes with Enter and Space.
- 4.1.2 Name, role, value: the native `details` and `summary` expose the expanded state.
- 1.4.3 Contrast (minimum): `color.text.link` on `color.background.surface-subtle` meets 4.5:1 in both modes.
- 1.4.1 Use of color: the toggle is underlined and has a chevron that changes direction.
- 2.5.8 Target size (minimum): the summary is 32 px tall and spans the banner width.
- ARIA pattern: Disclosure (WAI-ARIA Authoring Practices), provided by the native `details` element.

## Related items

- `site-identifier`: states the same fact at the foot of the page.
- `app-header`: sits directly below the banner.
- `skip-link`: comes before the banner in the page order.
