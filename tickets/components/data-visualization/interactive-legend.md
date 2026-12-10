# interactive-legend

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/interactive-legend`
- Spec file: `src/components/data-visualization/interactive-legend/interactive-legend.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/interactive-legend/interactive-legend.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-interactive-legend`
- [x] Renders `bx-interactive-legend` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-interactive-legend`: settings

- [ ] `hidden` (`string[]`, default `[]`): what it changes
- [ ] `items` (`LegendItem[]`, default `[]`): what it changes
- [ ] `label` (`string`, default `'Series'`): what it changes; the attribute `label`
- [ ] `minVisible` (`number`, default `1`): what it changes; the attribute `min-visible`

### `bx-interactive-legend`: events

- [ ] `bx-series-toggle` (detail `SeriesToggleDetail`): When an item is switched or Show all is chosen. detail: { key, visible, hidden }.

### `bx-interactive-legend`: parts

- [ ] part `item`: One toggle button.
- [ ] part `legend`: The group that holds the items.
- [ ] part `reset`: The Show all button.
- [ ] part `swatch`: The color and shape of the series.

### `bx-interactive-legend`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-interactive-legend__swatch--1`
- [ ] modifier `.bx-interactive-legend__swatch--2`
- [ ] modifier `.bx-interactive-legend__swatch--3`
- [ ] modifier `.bx-interactive-legend__swatch--4`
- [ ] modifier `.bx-interactive-legend__swatch--5`
- [ ] modifier `.bx-interactive-legend__swatch--6`
- [ ] modifier `.bx-interactive-legend__swatch--7`
- [ ] modifier `.bx-interactive-legend__swatch--8`
- [ ] modifier `.bx-interactive-legend__swatch--diamond`
- [ ] modifier `.bx-interactive-legend__swatch--dot`
- [ ] modifier `.bx-interactive-legend__swatch--line`
- [ ] modifier `.bx-interactive-legend__swatch--neutral`
- [ ] modifier `.bx-interactive-legend__swatch--triangle`
- [ ] the classes of its parts: `__button`, `__item`, `__label`, `__reset`, `__state`, `__swatch`, `__swatch--1`, `__swatch--2`, `__swatch--3`, `__swatch--4`, `__swatch--5`, `__swatch--6`, `__swatch--7`, `__swatch--8`, `__swatch--diamond`, `__swatch--dot`, `__swatch--line`, `__swatch--neutral`, `__swatch--triangle`, `__value`
- [ ] the states it styles by attribute: `aria-disabled`, `aria-pressed`
