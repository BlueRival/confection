# choropleth-map

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/choropleth-map`
- Spec file: `src/components/data-visualization/choropleth-map/choropleth-map.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/choropleth-map/choropleth-map.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-choropleth-map`
- [x] Renders `bx-choropleth-map` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-choropleth-map`: settings

- [ ] `data` (`ChartRow[]`, default `[]`): what it changes
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [ ] `hideTable` (`boolean`, default `false`): what it changes; the attribute `hide-table`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [ ] `valueLabel` (`string`, default `'Value'`): what it changes; the attribute `value-label`

### `bx-choropleth-map`: events

- [ ] `bx-point-focus` (detail `{ index: number; state: string; value: number | null | undefined; }`): When a state becomes the active reading, by pointer or keyboard. detail: { index, state, value }.

### `bx-choropleth-map`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-choropleth-map`: parts

- [ ] part `figure`: The figure that holds the legend, the map, the summary, and the data table.
- [ ] part `legend`: The color classes and their ranges.
- [ ] part `plot`: The focusable map area.
- [ ] part `table`: The data table disclosure.
- [ ] part `tooltip`: The tooltip.

### `bx-choropleth-map`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-choropleth-map__key--b1`
- [ ] modifier `.bx-choropleth-map__key--b2`
- [ ] modifier `.bx-choropleth-map__key--b3`
- [ ] modifier `.bx-choropleth-map__key--b4`
- [ ] modifier `.bx-choropleth-map__key--b5`
- [ ] modifier `.bx-choropleth-map__key--b6`
- [ ] modifier `.bx-choropleth-map__key--b7`
- [ ] modifier `.bx-choropleth-map__key--b8`
- [ ] modifier `.bx-choropleth-map__key--b9`
- [ ] modifier `.bx-choropleth-map__key--empty`
- [ ] modifier `.bx-choropleth-map__label--b1`
- [ ] modifier `.bx-choropleth-map__label--b2`
- [ ] modifier `.bx-choropleth-map__label--b3`
- [ ] modifier `.bx-choropleth-map__label--b4`
- [ ] modifier `.bx-choropleth-map__label--b5`
- [ ] modifier `.bx-choropleth-map__label--b6`
- [ ] modifier `.bx-choropleth-map__label--b7`
- [ ] modifier `.bx-choropleth-map__label--b8`
- [ ] modifier `.bx-choropleth-map__label--b9`
- [ ] modifier `.bx-choropleth-map__tile--b1`
- [ ] modifier `.bx-choropleth-map__tile--b2`
- [ ] modifier `.bx-choropleth-map__tile--b3`
- [ ] modifier `.bx-choropleth-map__tile--b4`
- [ ] modifier `.bx-choropleth-map__tile--b5`
- [ ] modifier `.bx-choropleth-map__tile--b6`
- [ ] modifier `.bx-choropleth-map__tile--b7`
- [ ] modifier `.bx-choropleth-map__tile--b8`
- [ ] modifier `.bx-choropleth-map__tile--b9`
- [ ] modifier `.bx-choropleth-map__tile--empty`
- [ ] the classes of its parts: `__abbr`, `__amount`, `__key--b1`, `__key--b2`, `__key--b3`, `__key--b4`, `__key--b5`, `__key--b6`, `__key--b7`, `__key--b8`, `__key--b9`, `__key--empty`, `__label--b1`, `__label--b2`, `__label--b3`, `__label--b4`, `__label--b5`, `__label--b6`, `__label--b7`, `__label--b8`, `__label--b9`, `__outline`, `__tile`, `__tile--b1`, `__tile--b2`, `__tile--b3`, `__tile--b4`, `__tile--b5`, `__tile--b6`, `__tile--b7`, `__tile--b8`, `__tile--b9`, `__tile--empty`
