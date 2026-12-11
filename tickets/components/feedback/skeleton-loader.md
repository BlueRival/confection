# skeleton-loader

- Kind: component of the group feedback
- Element: `src/components/feedback/skeleton-loader`
- Spec file: `src/components/feedback/skeleton-loader/skeleton-loader.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/skeleton-loader/skeleton-loader.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-skeleton-loader`
- [x] Renders `bx-skeleton-loader` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-skeleton-loader`: settings

- [ ] `label` (`string`, default `'Loading'`): what it changes; the attribute `label`
- [ ] `loadedLabel` (`string`, default `'Loaded'`): what it changes; the attribute `loaded-label`
- [x] `loading` (`boolean`, default `false`): what it changes; the attribute `loading`, which the component writes back
- [ ] `preset` (`string`, default `'text'`): what it changes; the attribute `preset`, which the component writes back

### `bx-skeleton-loader`: slots

- [ ] the default slot: The content. It does not render while `loading` is set.
- [x] slot `skeleton`: Your own placeholder shapes. Without it, `preset` supplies the shapes.

### `bx-skeleton-loader`: parts

- [ ] part `block`: A rectangle shape in a preset.
- [ ] part `circle`: A circle shape in a preset.
- [x] part `container`: The wrapper. It carries `aria-busy` while loading.
- [ ] part `content`: The content area.
- [x] part `heading`: A heading line shape in a preset.
- [x] part `skeleton`: The placeholder area, hidden from assistive technology.
- [x] part `status`: The visually hidden live region.
- [x] part `text`: A text line shape in a preset.

### `bx-skeleton-loader`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-skeleton-loader__cell--optional`
- [x] modifier `.bx-skeleton-loader__cell--wide`
- [ ] modifier `.bx-skeleton-loader__layout--rows`
- [ ] the classes of its parts: `__card`, `__cell`, `__cell--optional`, `__cell--wide`, `__layout`, `__layout--rows`, `__lines`, `__row`, `__status`
