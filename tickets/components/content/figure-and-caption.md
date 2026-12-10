# figure-and-caption

- Kind: component of the group content
- Element: `src/components/content/figure-and-caption`
- Spec file: `src/components/content/figure-and-caption/figure-and-caption.spec.ts`
- Run: `npm run test:elements -- src/components/content/figure-and-caption/figure-and-caption.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-figure-and-caption`
- [x] Renders `bx-figure-and-caption` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-figure-and-caption`: settings

- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `source` (`string`, default `''`): what it changes; the attribute `source`

### `bx-figure-and-caption`: slots

- [ ] the default slot: The picture: an `img` or `svg` element, or a chart.
- [ ] slot `caption`: What the figure shows.

### `bx-figure-and-caption`: parts

- [ ] part `base`: The figure.
- [ ] part `caption`: The caption.
- [ ] part `label`: The figure number.
- [ ] part `media`: The region that holds the picture and scrolls sideways when it is wider than the figure.
- [ ] part `source`: The line that names where the data comes from.

### `bx-figure-and-caption`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__caption`, `__label`, `__media`, `__source`
