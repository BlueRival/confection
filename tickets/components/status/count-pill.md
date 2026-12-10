# count-pill

- Kind: component of the group status
- Element: `src/components/status/count-pill`
- Spec file: `src/components/status/count-pill/count-pill.spec.ts`
- Run: `npm run test:elements -- src/components/status/count-pill/count-pill.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-count-pill`
- [x] Renders `bx-count-pill` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-count-pill`: settings

- [ ] `count` (`string`, default `''`): what it changes; the attribute `count`
- [ ] `counts` (`string`, default `''`): what it changes; the attribute `counts`
- [ ] `tone` (`string`, default `'neutral'`): what it changes; the attribute `tone`, which the component writes back

### `bx-count-pill`: parts

- [ ] part `base`: The pill.
- [ ] part `hidden-text`: The visually hidden words that say what the number counts, when `counts` is set.

### `bx-count-pill`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-count-pill--brand`
- [ ] modifier `.bx-count-pill--error`
