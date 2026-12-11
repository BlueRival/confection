# chart-empty-state

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/chart-empty-state`
- Spec file: `src/components/data-visualization/chart-empty-state/chart-empty-state.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/chart-empty-state/chart-empty-state.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-chart-empty-state`
- [x] Renders `bx-chart-empty-state` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-chart-empty-state`: settings

- [x] `heading` (`string`, default `'No data for this period'`): what it changes; the attribute `heading`
- [x] `icon` (`IconName`, default `'chart'`): what it changes; the attribute `icon`
- [x] `level` (`number`, default `3`): what it changes; the attribute `level`
- [x] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [x] `text` (`string`, default `''`): what it changes; the attribute `text`

### `bx-chart-empty-state`: slots

- [x] slot `actions`: One primary action that fills the chart, and optionally a tertiary link to help.

### `bx-chart-empty-state`: parts

- [x] part `actions`: The actions row.
- [x] part `art`: The circle that holds the icon.
- [x] part `empty`: The container.
- [x] part `text`: The explanation.
- [x] part `title`: The heading.

### `bx-chart-empty-state`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-chart-empty-state--lg`
- [x] modifier `.bx-chart-empty-state--sm`
- [x] the classes of its parts: `__actions`, `__art`, `__icon`, `__title`
