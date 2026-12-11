# source-reference-line

- Kind: component of the group callouts
- Element: `src/components/callouts/source-reference-line`
- Spec file: `src/components/callouts/source-reference-line/source-reference-line.spec.ts`
- Run: `npm run test:elements -- src/components/callouts/source-reference-line/source-reference-line.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-source-reference-line`
- [x] Renders `bx-source-reference-line` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-source-reference-line`: settings

- [x] `href` (`string`, default `''`): what it changes; the attribute `href`
- [x] `icon` (`boolean`, default `false`): what it changes; the attribute `icon`, which the component writes back
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `reference` (`string`, default `''`): what it changes; the attribute `reference`
- [x] `ruled` (`boolean`, default `false`): what it changes; the attribute `ruled`, which the component writes back

### `bx-source-reference-line`: parts

- [x] part `base`: The line.
- [x] part `icon`: The document icon.
- [x] part `label`: The word that says what the reference is.
- [x] part `link`: The link, when `href` is set.
- [x] part `reference`: The cite element that holds the reference.

### `bx-source-reference-line`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-source-reference-line--ruled`
- [x] the classes of its parts: `__icon`, `__label`, `__reference`
