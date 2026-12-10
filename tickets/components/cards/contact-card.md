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

- [ ] `avatar` (`boolean`, default `false`): what it changes; the attribute `avatar`, which the component writes back
- [ ] `email` (`string`, default `''`): what it changes; the attribute `email`
- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `hours` (`string`, default `''`): what it changes; the attribute `hours`
- [ ] `phone` (`string`, default `''`): what it changes; the attribute `phone`
- [ ] `variant` (`string`, default `'outlined'`): what it changes; the attribute `variant`, which the component writes back

### `bx-contact-card`: parts

- [ ] part `avatar`: The circle with the person icon.
- [ ] part `base`: The card surface.
- [ ] part `eyebrow`: The line above the heading, usually the organization.
- [ ] part `footer`: The region that holds the hours.
- [ ] part `header`: The region that holds the eyebrow and the heading.
- [ ] part `hours`: When the contact answers.
- [ ] part `icon`: The mail, phone, or person icon.
- [ ] part `identity`: The row that holds the role mark and the header.
- [ ] part `link`: A `mailto:` or `tel:` link.
- [ ] part `method`: One way to reach the contact, with an icon and a link.
- [ ] part `methods`: The list of ways to reach the contact.
- [ ] part `title`: The heading element that holds the team or role name.

### `bx-contact-card`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__avatar`, `__avatar-icon`, `__hours`, `__icon`, `__identity`, `__link`, `__method`, `__methods`
