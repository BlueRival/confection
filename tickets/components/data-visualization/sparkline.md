# sparkline

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/sparkline`
- Spec file: `src/components/data-visualization/sparkline/sparkline.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/sparkline/sparkline.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-sparkline`
- [x] Renders `bx-sparkline` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-sparkline`: settings

- [ ] `area` (`boolean`, default `false`): what it changes; the attribute `area`
- [ ] `color` (`number`, default `1`): what it changes; the attribute `color`
- [ ] `data` (`SparkValue[]`, default `[]`): what it changes
- [x] `decorative` (`boolean`, default `false`): what it changes; the attribute `decorative`
- [x] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-sparkline`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-sparkline`: parts

- [x] part `svg`: The drawing.

### `bx-sparkline`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-sparkline__area--s2`
- [ ] modifier `.bx-sparkline__area--s3`
- [ ] modifier `.bx-sparkline__area--s4`
- [ ] modifier `.bx-sparkline__area--s5`
- [ ] modifier `.bx-sparkline__area--s6`
- [ ] modifier `.bx-sparkline__area--s7`
- [ ] modifier `.bx-sparkline__area--s8`
- [ ] modifier `.bx-sparkline__dot--s2`
- [ ] modifier `.bx-sparkline__dot--s3`
- [ ] modifier `.bx-sparkline__dot--s4`
- [ ] modifier `.bx-sparkline__dot--s5`
- [ ] modifier `.bx-sparkline__dot--s6`
- [ ] modifier `.bx-sparkline__dot--s7`
- [ ] modifier `.bx-sparkline__dot--s8`
- [ ] modifier `.bx-sparkline__line--s2`
- [ ] modifier `.bx-sparkline__line--s3`
- [ ] modifier `.bx-sparkline__line--s4`
- [ ] modifier `.bx-sparkline__line--s5`
- [ ] modifier `.bx-sparkline__line--s6`
- [ ] modifier `.bx-sparkline__line--s7`
- [ ] modifier `.bx-sparkline__line--s8`
- [ ] the classes of its parts: `__area`, `__area--s2`, `__area--s3`, `__area--s4`, `__area--s5`, `__area--s6`, `__area--s7`, `__area--s8`, `__dot`, `__dot--s2`, `__dot--s3`, `__dot--s4`, `__dot--s5`, `__dot--s6`, `__dot--s7`, `__dot--s8`, `__line`, `__line--s2`, `__line--s3`, `__line--s4`, `__line--s5`, `__line--s6`, `__line--s7`, `__line--s8`, `__ring`, `__svg`
