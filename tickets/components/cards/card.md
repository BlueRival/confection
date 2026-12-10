# card

- Kind: component of the group cards
- Element: `src/components/cards/card`
- Spec file: `src/components/cards/card/card.spec.ts`
- Run: `npm run test:elements -- src/components/cards/card/card.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-card`
- [x] Renders `bx-card` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-card`: settings

- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `horizontal` (`boolean`, default `false`): what it changes; the attribute `horizontal`, which the component writes back
- [ ] `meta` (`string`, default `''`): what it changes; the attribute `meta`
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `variant` (`string`, default `'outlined'`): what it changes; the attribute `variant`, which the component writes back

### `bx-card`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-card`: slots

- [ ] the default slot: The body: paragraphs, lists, stat blocks, or a table.
- [ ] slot `footer`: Badges, a source line, or links, set apart from the body by a rule.
- [ ] slot `media`: An image or chart at the top, or at the start with `horizontal`.

### `bx-card`: parts

- [ ] part `base`: The card surface.
- [ ] part `body`: The body region.
- [ ] part `eyebrow`: The category line above the heading.
- [ ] part `footer`: The footer region.
- [ ] part `header`: The region that holds the eyebrow, the heading, and the meta line.
- [ ] part `media`: The region that holds the media.
- [ ] part `meta`: The line of supporting facts under the heading.
- [ ] part `title`: The heading element.

### `bx-card`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-card--accent`
- [ ] modifier `.bx-card--elevated`
- [ ] modifier `.bx-card--horizontal`
- [ ] modifier `.bx-card--subtle`
- [ ] the classes of its parts: `__body`, `__content`, `__eyebrow`, `__footer`, `__header`, `__media`, `__meta`, `__title`
