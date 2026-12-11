# loading-state

- Kind: component of the group feedback
- Element: `src/components/feedback/loading-state`
- Spec file: `src/components/feedback/loading-state/loading-state.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/loading-state/loading-state.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-loading-state`
- [x] Renders `bx-loading-state` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-loading-state`: settings

- [x] `label` (`string`, default `'Loading content'`): what it changes; the attribute `label`
- [x] `loading` (`boolean`, default `false`): what it changes; the attribute `loading`, which the component writes back
- [ ] `shape` (`string`, default `'cards'`): what it changes; the attribute `shape`, which the component writes back

### `bx-loading-state`: slots

- [x] the default slot: The loaded content. It does not show while `loading` is set.

### `bx-loading-state`: parts

- [x] part `base`: The region that loads. It sets `aria-busy` while `loading` is set.
- [x] part `skeleton`: The placeholder shapes.
- [x] part `status`: The visually hidden status message.

### `bx-loading-state`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-loading-state__cell--optional`
- [x] modifier `.bx-loading-state__cell--wide`
- [x] modifier `.bx-loading-state__grid--three`
- [x] the classes of its parts: `__cell`, `__cell--optional`, `__cell--wide`, `__grid`, `__grid--three`, `__item`, `__row`
