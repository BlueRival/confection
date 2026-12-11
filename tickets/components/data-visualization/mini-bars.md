# mini-bars

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/mini-bars`
- Spec file: `src/components/data-visualization/mini-bars/mini-bars.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/mini-bars/mini-bars.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-mini-bars`
- [x] Renders `bx-mini-bars` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-mini-bars`: settings

- [ ] `color` (`number`, default `1`): what it changes; the attribute `color`
- [ ] `data` (`MiniBarInput[]`, default `[]`): what it changes
- [x] `decorative` (`boolean`, default `false`): what it changes; the attribute `decorative`
- [ ] `emphasizeLast` (`boolean`, default `false`): what it changes; the attribute `emphasize-last`
- [ ] `format` (`string`, default `'number'`): what it changes; the attribute `format`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [x] `unit` (`string`, default `''`): what it changes; the attribute `unit`

### `bx-mini-bars`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-mini-bars`: parts

- [x] part `svg`: The drawing.

### `bx-mini-bars`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-mini-bars__bar--muted`
- [ ] modifier `.bx-mini-bars__bar--s2`
- [ ] modifier `.bx-mini-bars__bar--s3`
- [ ] modifier `.bx-mini-bars__bar--s4`
- [ ] modifier `.bx-mini-bars__bar--s5`
- [ ] modifier `.bx-mini-bars__bar--s6`
- [ ] modifier `.bx-mini-bars__bar--s7`
- [ ] modifier `.bx-mini-bars__bar--s8`
- [ ] the classes of its parts: `__bar`, `__bar--muted`, `__bar--s2`, `__bar--s3`, `__bar--s4`, `__bar--s5`, `__bar--s6`, `__bar--s7`, `__bar--s8`, `__baseline`, `__svg`
