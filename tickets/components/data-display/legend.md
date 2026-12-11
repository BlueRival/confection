# legend

- Kind: component of the group data-display
- Element: `src/components/data-display/legend`
- Spec file: `src/components/data-display/legend/legend.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/legend/legend.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-legend`
- [x] Renders `bx-legend` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-legend`: settings

- [ ] `items` (`LegendItem[]`, default `[]`): what it changes
- [x] `label` (`string`, default `'Chart legend'`): what it changes; the attribute `label`
- [ ] `layout` (`string`, default `'horizontal'`): what it changes; the attribute `layout`, which the component writes back
- [ ] `shape` (`string`, default `'square'`): what it changes; the attribute `shape`, which the component writes back
- [x] `showValues` (`boolean`, default `false`): what it changes; the attribute `show-values`, which the component writes back

### `bx-legend`: parts

- [x] part `base`: The list.
- [x] part `item`: One entry.
- [x] part `label`: The series name.
- [x] part `swatch`: The color and shape of the series.
- [x] part `value`: The value of the series. Drawn with `show-values`.

### `bx-legend`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-legend--vertical`
- [x] modifier `.bx-legend__swatch--1`
- [x] modifier `.bx-legend__swatch--2`
- [x] modifier `.bx-legend__swatch--3`
- [x] modifier `.bx-legend__swatch--4`
- [ ] modifier `.bx-legend__swatch--5`
- [ ] modifier `.bx-legend__swatch--6`
- [ ] modifier `.bx-legend__swatch--7`
- [ ] modifier `.bx-legend__swatch--8`
- [x] modifier `.bx-legend__swatch--dot`
- [x] modifier `.bx-legend__swatch--line`
- [x] modifier `.bx-legend__swatch--severity-critical`
- [x] modifier `.bx-legend__swatch--severity-high`
- [x] modifier `.bx-legend__swatch--severity-low`
- [x] modifier `.bx-legend__swatch--severity-medium`
- [ ] the classes of its parts: `__item`, `__label`, `__swatch`, `__swatch--1`, `__swatch--2`, `__swatch--3`, `__swatch--4`, `__swatch--5`, `__swatch--6`, `__swatch--7`, `__swatch--8`, `__swatch--dot`, `__swatch--line`, `__swatch--severity-critical`, `__swatch--severity-high`, `__swatch--severity-low`, `__swatch--severity-medium`, `__value`
- [ ] the states it styles by attribute: `data-color`
