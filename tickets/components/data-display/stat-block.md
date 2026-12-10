# stat-block

- Kind: component of the group data-display
- Element: `src/components/data-display/stat-block`
- Spec file: `src/components/data-display/stat-block/stat-block.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/stat-block/stat-block.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-stat-block`
- [x] Renders `bx-stat-block` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-stat-block`: settings

- [ ] `centered` (`boolean`, default `false`): what it changes; the attribute `centered`, which the component writes back
- [ ] `context` (`string`, default `''`): what it changes; the attribute `context`
- [ ] `delta` (`string`, default `''`): what it changes; the attribute `delta`
- [ ] `direction` (`string`, default `'none'`): what it changes; the attribute `direction`, which the component writes back
- [ ] `href` (`string`, default `''`): what it changes; the attribute `href`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `sentiment` (`string`, default `'neutral'`): what it changes; the attribute `sentiment`, which the component writes back
- [ ] `size` (`string`, default `'medium'`): what it changes; the attribute `size`, which the component writes back
- [ ] `unit` (`string`, default `''`): what it changes; the attribute `unit`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-stat-block`: parts

- [ ] part `base`: The stat block.
- [ ] part `context`: What the change is compared with.
- [ ] part `delta`: The change, with its direction mark and hidden direction text.
- [ ] part `footer`: The row that holds the change and the context.
- [ ] part `label`: What the number counts or measures. It holds the link when there is an `href`.
- [ ] part `link`: The link, drawn with `href`.
- [ ] part `unit`: The unit after the number.
- [ ] part `value`: The number and its unit.

### `bx-stat-block`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-stat-block--centered`
- [ ] modifier `.bx-stat-block--large`
- [ ] modifier `.bx-stat-block__delta--decrease`
- [ ] modifier `.bx-stat-block__delta--increase`
- [ ] modifier `.bx-stat-block__delta--negative`
- [ ] modifier `.bx-stat-block__delta--none`
- [ ] modifier `.bx-stat-block__delta--positive`
- [ ] the classes of its parts: `__context`, `__delta`, `__delta--decrease`, `__delta--increase`, `__delta--negative`, `__delta--none`, `__delta--positive`, `__footer`, `__label`, `__unit`, `__value`
