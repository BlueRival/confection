# contact-card

- Kind: component of the group cards
- Element: `src/components/cards/contact-card`
- Spec file: `src/components/cards/contact-card/contact-card.spec.ts`
- Run: `npm run test:elements -- src/components/cards/contact-card/contact-card.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-contact-card`
- [x] Renders `bx-contact-card` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-contact-card`: settings

- [x] `avatar` (`boolean`, default `false`): what it changes; the attribute `avatar`, which the component writes back
- [x] `email` (`string`, default `''`): what it changes; the attribute `email`
- [x] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `hours` (`string`, default `''`): what it changes; the attribute `hours`
- [x] `phone` (`string`, default `''`): what it changes; the attribute `phone`
- [x] `variant` (`string`, default `'outlined'`): what it changes; the attribute `variant`, which the component writes back

### `bx-contact-card`: parts

- [x] part `avatar`: The circle with the person icon.
- [x] part `base`: The card surface.
- [x] part `eyebrow`: The line above the heading, usually the organization.
- [x] part `footer`: The region that holds the hours.
- [x] part `header`: The region that holds the eyebrow and the heading.
- [x] part `hours`: When the contact answers.
- [x] part `icon`: The mail, phone, or person icon.
- [x] part `identity`: The row that holds the role mark and the header.
- [x] part `link`: A `mailto:` or `tel:` link.
- [x] part `method`: One way to reach the contact, with an icon and a link.
- [x] part `methods`: The list of ways to reach the contact.
- [x] part `title`: The heading element that holds the team or role name.

### `bx-contact-card`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__avatar`, `__avatar-icon`, `__hours`, `__icon`, `__identity`, `__link`, `__method`, `__methods`
