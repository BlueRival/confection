# echart

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/echart`
- Spec file: `src/components/data-visualization/echart/echart.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/echart/echart.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-echart`
- [x] Renders `bx-echart` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-echart`: settings

- [ ] `colorStart` (`number`, default `1`): what it changes; the attribute `color-start`
- [ ] `description` (`string`, default `''`): what it changes; the attribute `description`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `height` (`string`, default `'md'`): what it changes; the attribute `height`, which the component writes back
- [ ] `hideHeading` (`boolean`, default `false`): what it changes; the attribute `hide-heading`
- [ ] `option` (`null | { [x: string]: unknown; }`, default `null`): what it changes
- [ ] `table` (`EchartTable | null`, default `null`): what it changes

### `bx-echart`: parts

- [ ] part `chart`: The drawing area.
- [ ] part `description`: The description.
- [ ] part `figure`: The frame that holds the title, description, chart, and data table.
- [ ] part `table`: The data table disclosure.
- [ ] part `title`: The heading.

### `bx-echart`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-echart__chart--lg`
- [ ] modifier `.bx-echart__chart--md`
- [ ] modifier `.bx-echart__chart--sm`
- [ ] the classes of its parts: `__chart`, `__chart--lg`, `__chart--md`, `__chart--sm`, `__description`, `__scroll`, `__table`, `__title`
