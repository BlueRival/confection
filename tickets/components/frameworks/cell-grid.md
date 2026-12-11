# cell-grid

- Kind: component of the group frameworks
- Element: `src/components/frameworks/cell-grid`
- Spec file: `src/components/frameworks/cell-grid/cell-grid.spec.ts`
- Run: `npm run test:elements -- src/components/frameworks/cell-grid/cell-grid.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-cell-grid`, `bx-cell-grid-cell`
- [x] Renders `bx-cell-grid` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-cell-grid`: settings

- [ ] `available` (`string`, default `'none'`): what it changes; the attribute `available`, which the component writes back
- [x] `brand` (`boolean`, default `false`): what it changes; the attribute `brand`, which the component writes back
- [x] `byColumn` (`boolean`, default `false`): what it changes; the attribute `by-column`, which the component writes back
- [ ] `cellName` (`string`, default `'Cell'`): what it changes; the attribute `cell-name`
- [ ] `columnName` (`string`, default `'Column'`): what it changes; the attribute `column-name`
- [x] `columns` (`number`, default `1`): what it changes; the attribute `columns`, which the component writes back
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `labels` (`boolean`, default `false`): what it changes; the attribute `labels`, which the component writes back
- [x] `locked` (`boolean`, default `false`): what it changes; the attribute `locked`, which the component writes back
- [x] `mini` (`boolean`, default `false`): what it changes; the attribute `mini`, which the component writes back
- [x] `round` (`boolean`, default `false`): what it changes; the attribute `round`, which the component writes back
- [x] `rows` (`number`, default `1`): what it changes; the attribute `rows`, which the component writes back
- [x] `scrim` (`string`, default `''`): what it changes; the attribute `scrim`
- [x] `spaced` (`boolean`, default `false`): what it changes; the attribute `spaced`, which the component writes back

### `bx-cell-grid`: slots

- [ ] the default slot: The cells that differ from an empty cell: `bx-cell-grid-cell` elements.
- [ ] slot `overlay`: A layer over the cells for lines and marks, drawn on the same rows and columns as the cells. Place a child with the `grid-row` and `grid-column` styles.

### `bx-cell-grid`: parts

- [x] part `base`: The block. An application sets the color knobs (`--bx-cell-grid-surface`, `--bx-cell-grid-cell`, `--bx-cell-grid-edge`) on this part.
- [x] part `cell`: One cell.
- [x] part `column`: One column, when `by-column` is set. A button when `available` is `columns`.
- [x] part `label`: One column number.
- [x] part `labels`: The row of column numbers under the plot.
- [x] part `overlay`: The layer over the plot, for the `overlay` slot or the `scrim` message.
- [x] part `plot`: The surface that holds the cells.

### `bx-cell-grid`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-cell-grid-cell`: settings

- [ ] `column` (`number | undefined`): what it changes; the attribute `column`
- [ ] `current` (`boolean`, default `false`): what it changes; the attribute `current`
- [ ] `emphasis` (`boolean`, default `false`): what it changes; the attribute `emphasis`
- [ ] `label` (`string | undefined`): what it changes; the attribute `label`
- [ ] `number` (`number | undefined`): what it changes; the attribute `number`
- [ ] `participant` (`number | undefined`): what it changes; the attribute `participant`
- [ ] `row` (`number | undefined`): what it changes; the attribute `row`

### `bx-cell-grid-cell`: slots

- [ ] the default slot: What the cell holds: a letter, or a marker. A cell with a `label` is an image to assistive technology, so what it holds is hidden from it.

### `bx-cell-grid-cell`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-cell-grid--brand`
- [x] modifier `.bx-cell-grid--by-column`
- [x] modifier `.bx-cell-grid--mini`
- [x] modifier `.bx-cell-grid--round`
- [x] modifier `.bx-cell-grid--spaced`
- [x] modifier `.bx-cell-grid__cell--emphasis`
- [ ] modifier `.bx-cell-grid__overlay--aligned`
- [x] modifier `.bx-cell-grid__overlay--scrim`
- [ ] the classes of its parts: `__cell`, `__cell--emphasis`, `__column`, `__label`, `__labels`, `__overlay`, `__overlay--aligned`, `__overlay--scrim`, `__plot`, `__row`
- [ ] the states it styles by attribute: `aria-current`, `aria-disabled`
