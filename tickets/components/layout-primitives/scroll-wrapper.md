# scroll-wrapper

- Kind: component of the group layout-primitives
- Element: `src/components/layout-primitives/scroll-wrapper`
- Spec file: `src/components/layout-primitives/scroll-wrapper/scroll-wrapper.spec.ts`
- Run: `npm run test:elements -- src/components/layout-primitives/scroll-wrapper/scroll-wrapper.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-scroll-wrapper`
- [x] Renders `bx-scroll-wrapper` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-scroll-wrapper`: settings

- [ ] `framed` (`boolean`, default `false`): what it changes; the attribute `framed`, which the component writes back
- [ ] `hiddenLabel` (`string`, default `''`): what it changes; the attribute `hidden-label`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`

### `bx-scroll-wrapper`: slots

- [ ] the default slot: The content that scrolls: a table, a chart, or a code sample.

### `bx-scroll-wrapper`: parts

- [ ] part `base`: The wrapper.
- [ ] part `frame`: The box around the scroller, with the edge shadows.
- [ ] part `label`: The visible name of the region.
- [ ] part `scroller`: The region that scrolls and takes keyboard focus.

### `bx-scroll-wrapper`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-scroll-wrapper--framed`
- [ ] the classes of its parts: `__frame`, `__scroller`
