# ring-progress

- Kind: component of the group data-visualization
- Element: `src/components/data-visualization/ring-progress`
- Spec file: `src/components/data-visualization/ring-progress/ring-progress.spec.ts`
- Run: `npm run test:elements -- src/components/data-visualization/ring-progress/ring-progress.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-ring-progress`
- [x] Renders `bx-ring-progress` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-ring-progress`: settings

- [ ] `caption` (`string`, default `''`): what it changes; the attribute `caption`
- [ ] `color` (`number`, default `1`): what it changes; the attribute `color`
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `max` (`number`, default `100`): what it changes; the attribute `max`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `value` (`number`, default `0`): what it changes; the attribute `value`

### `bx-ring-progress`: parts

- [ ] part `caption`: The amounts behind the percent, such as "41 of 50 systems".
- [ ] part `container`: The ring, the label, and the caption together.
- [ ] part `label`: The name of the measure.
- [ ] part `ring`: The ring with its percent. It carries the progressbar role.
- [ ] part `value`: The percent in the center.

### `bx-ring-progress`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-ring-progress--lg`
- [ ] modifier `.bx-ring-progress--md`
- [ ] modifier `.bx-ring-progress__arc--s2`
- [ ] modifier `.bx-ring-progress__arc--s3`
- [ ] modifier `.bx-ring-progress__arc--s4`
- [ ] modifier `.bx-ring-progress__arc--s5`
- [ ] modifier `.bx-ring-progress__arc--s6`
- [ ] modifier `.bx-ring-progress__arc--s7`
- [ ] modifier `.bx-ring-progress__arc--s8`
- [ ] modifier `.bx-ring-progress__track--s2`
- [ ] modifier `.bx-ring-progress__track--s3`
- [ ] modifier `.bx-ring-progress__track--s4`
- [ ] modifier `.bx-ring-progress__track--s5`
- [ ] modifier `.bx-ring-progress__track--s6`
- [ ] modifier `.bx-ring-progress__track--s7`
- [ ] modifier `.bx-ring-progress__track--s8`
- [ ] the classes of its parts: `__arc`, `__arc--s2`, `__arc--s3`, `__arc--s4`, `__arc--s5`, `__arc--s6`, `__arc--s7`, `__arc--s8`, `__caption`, `__label`, `__ring`, `__svg`, `__track`, `__track--s2`, `__track--s3`, `__track--s4`, `__track--s5`, `__track--s6`, `__track--s7`, `__track--s8`, `__value`
