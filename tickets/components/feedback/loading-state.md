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

- [ ] `label` (`string`, default `'Loading content'`): what it changes; the attribute `label`
- [ ] `loading` (`boolean`, default `false`): what it changes; the attribute `loading`, which the component writes back
- [ ] `shape` (`string`, default `'cards'`): what it changes; the attribute `shape`, which the component writes back

### `bx-loading-state`: slots

- [ ] the default slot: The loaded content. It does not show while `loading` is set.

### `bx-loading-state`: parts

- [ ] part `base`: The region that loads. It sets `aria-busy` while `loading` is set.
- [ ] part `skeleton`: The placeholder shapes.
- [ ] part `status`: The visually hidden status message.

### `bx-loading-state`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-loading-state__cell--optional`
- [ ] modifier `.bx-loading-state__cell--wide`
- [ ] modifier `.bx-loading-state__grid--three`
- [ ] the classes of its parts: `__cell`, `__cell--optional`, `__cell--wide`, `__grid`, `__grid--three`, `__item`, `__row`
