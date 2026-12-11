# official-banner

- Kind: component of the group brand-identity
- Element: `src/components/brand-identity/official-banner`
- Spec file: `src/components/brand-identity/official-banner/official-banner.spec.ts`
- Run: `npm run test:elements -- src/components/brand-identity/official-banner/official-banner.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-official-banner`
- [x] Renders `bx-official-banner` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-official-banner`: settings

- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back

### `bx-official-banner`: parts

- [x] part `banner`: The section that holds the whole banner.
- [x] part `content`: The explanation.
- [x] part `summary`: The native summary that opens the explanation.

### `bx-official-banner`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__body`, `__content`, `__details`, `__domain`, `__heading`, `__icon`, `__inner`, `__item`, `__summary`, `__text`, `__toggle`
