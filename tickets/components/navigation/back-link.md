# back-link

- Kind: component of the group navigation
- Element: `src/components/navigation/back-link`
- Spec file: `src/components/navigation/back-link/back-link.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/back-link/back-link.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-back-link`
- [x] Renders `bx-back-link` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-back-link`: settings

- [x] `href` (`string`, default `'#'`): what it changes; the attribute `href`
- [x] `parent` (`string`, default `''`): what it changes; the attribute `parent`

### `bx-back-link`: parts

- [x] part `base`: The link.
- [x] part `icon`: The arrow before the text.
- [x] part `text`: The text, "Back to" and the name of the parent page.

### `bx-back-link`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__icon`, `__text`
