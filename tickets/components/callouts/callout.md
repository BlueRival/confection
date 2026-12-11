# callout

- Kind: component of the group callouts
- Element: `src/components/callouts/callout`
- Spec file: `src/components/callouts/callout/callout.spec.ts`
- Run: `npm run test:elements -- src/components/callouts/callout/callout.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-callout`
- [x] Renders `bx-callout` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-callout`: settings

- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `variant` (`string`, default `'info'`): what it changes; the attribute `variant`, which the component writes back

### `bx-callout`: slots

- [x] the default slot: The message.
- [x] slot `actions`: 1 or 2 links for the next step.

### `bx-callout`: parts

- [x] part `actions`: The actions row.
- [x] part `base`: The callout surface.
- [x] part `body`: The message region.
- [x] part `icon`: The variant icon.
- [x] part `title`: The title text.

### `bx-callout`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-callout--brand`
- [x] modifier `.bx-callout--neutral`
- [x] modifier `.bx-callout--success`
- [x] the classes of its parts: `__actions`, `__body`, `__content`, `__icon`, `__title`
