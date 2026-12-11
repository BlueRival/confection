# link-card

- Kind: component of the group cards
- Element: `src/components/cards/link-card`
- Spec file: `src/components/cards/link-card/link-card.spec.ts`
- Run: `npm run test:elements -- src/components/cards/link-card/link-card.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-link-card`
- [x] Renders `bx-link-card` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-link-card`: settings

- [x] `cue` (`string`, default `''`): what it changes; the attribute `cue`
- [x] `external` (`boolean`, default `false`): what it changes; the attribute `external`, which the component writes back
- [x] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `href` (`string`, default `''`): what it changes; the attribute `href`
- [x] `variant` (`string`, default `'outlined'`): what it changes; the attribute `variant`, which the component writes back

### `bx-link-card`: slots

- [x] the default slot: The body: 1 to 2 sentences.

### `bx-link-card`: parts

- [x] part `base`: The card surface.
- [x] part `body`: The body region.
- [x] part `cue`: The text and arrow at the bottom, hidden from assistive technology.
- [x] part `eyebrow`: The category line above the heading.
- [x] part `header`: The region that holds the eyebrow and the heading.
- [x] part `icon`: The arrow icon of the cue, and the external-site icon of an external link.
- [x] part `link`: The link. It covers the whole card.
- [x] part `title`: The heading element that holds the link.

### `bx-link-card`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__cue`, `__icon`, `__link`, `__new-tab-icon`
