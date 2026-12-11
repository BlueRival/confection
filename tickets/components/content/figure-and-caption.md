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

- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `source` (`string`, default `''`): what it changes; the attribute `source`

### `bx-figure-and-caption`: slots

- [x] the default slot: The picture: an `img` or `svg` element, or a chart.
- [x] slot `caption`: What the figure shows.

### `bx-figure-and-caption`: parts

- [x] part `base`: The figure.
- [x] part `caption`: The caption.
- [x] part `label`: The figure number.
- [x] part `media`: The region that holds the picture and scrolls sideways when it is wider than the figure.
- [x] part `source`: The line that names where the data comes from.

### `bx-figure-and-caption`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__caption`, `__label`, `__media`, `__source`
