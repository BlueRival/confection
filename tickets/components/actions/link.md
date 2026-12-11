# link

- Kind: component of the group actions
- Element: `src/components/actions/link`
- Spec file: `src/components/actions/link/link.spec.ts`
- Run: `npm run test:elements -- src/components/actions/link/link.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-link`
- [x] Renders `bx-link` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-link`: settings

- [x] `arrow` (`boolean`, default `false`): what it changes; the attribute `arrow`, which the component writes back
- [x] `external` (`boolean`, default `false`): what it changes; the attribute `external`, which the component writes back
- [x] `href` (`string`, default `''`): what it changes; the attribute `href`
- [ ] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-link`: slots

- [x] the default slot: The link text. It names the destination.

### `bx-link`: parts

- [x] part `base`: The native `a` element.
- [x] part `hidden-text`: The visually hidden text "(opens in a new tab)".
- [x] part `icon`: The trailing arrow or external-site icon.

### `bx-link`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-link--external`
- [ ] modifier `.bx-link--on-brand`
- [x] modifier `.bx-link--standalone`
- [ ] modifier `.bx-link--subtle`
- [x] the classes of its parts: `__icon`
