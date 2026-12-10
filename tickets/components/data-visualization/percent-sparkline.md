# percent-sparkline

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/percent-sparkline`
- Spec file: `src/components/data-visualization/percent-sparkline/percent-sparkline.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/percent-sparkline/percent-sparkline.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-percent-sparkline`
- [x] Renders `bx-percent-sparkline` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-percent-sparkline`: settings

- [ ] `area` (`boolean`, default `false`): what it changes; the attribute `area`
- [ ] `color` (`number`, default `1`): what it changes; the attribute `color`
- [ ] `data` (`SparkValue[]`, default `[]`): what it changes
- [ ] `decorative` (`boolean`, default `false`): what it changes; the attribute `decorative`
- [ ] `format` (`string`, default `'percent'`): what it changes; the attribute `format`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `target` (`number | undefined`): what it changes; the attribute `target`
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-percent-sparkline`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-percent-sparkline`: parts

- [ ] part `svg`: The drawing.

### `bx-percent-sparkline`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-percent-sparkline--lg`
- [ ] the classes of its parts: `__scale`, `__target`
