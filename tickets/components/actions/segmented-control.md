# segmented-control

- Kind: component of the group actions
- Element: `src/components/actions/segmented-control`
- Spec file: `src/components/actions/segmented-control/segmented-control.spec.ts`
- Run: `npm run test:elements -- src/components/actions/segmented-control/segmented-control.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-segmented-control`, `bx-segmented-control-option`
- [x] Renders `bx-segmented-control` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-segmented-control`: settings

- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `fullWidth` (`boolean`, default `false`): what it changes; the attribute `full-width`, which the component writes back
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `name` (`string | undefined`): what it changes; the attribute `name`
- [ ] `options` (`SegmentOption[]`, default `[]`): what it changes
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`, which the component writes back

### `bx-segmented-control`: slots

- [ ] the default slot: The `bx-segmented-control-option` elements.

### `bx-segmented-control`: parts

- [ ] part `container`: The radio group that holds the segments.
- [ ] part `icon`: The icon of a segment.
- [ ] part `label`: The text of a segment.
- [ ] part `segment`: One segment.

### `bx-segmented-control`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-segmented-control-option`: settings

- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `icon` (`string | undefined`): what it changes; the attribute `icon`, which the component writes back
- [ ] `value` (`string | undefined`): what it changes; the attribute `value`, which the component writes back

### `bx-segmented-control-option`: slots

- [ ] the default slot: The label text.

### `bx-segmented-control-option`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-segmented-control--full-width`
- [ ] modifier `.bx-segmented-control--lg`
- [ ] modifier `.bx-segmented-control--sm`
- [ ] modifier `.bx-segmented-control__label--icon-narrow`
- [ ] modifier `.bx-segmented-control__segment--icon-narrow`
- [ ] the classes of its parts: `__icon`, `__label`, `__label--icon-narrow`, `__segment`, `__segment--icon-narrow`
- [ ] the states it styles by attribute: `aria-checked`, `aria-disabled`
