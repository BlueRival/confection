# ranked-bar-list

- Kind: component of the group data-display
- Element: `src/components/data-display/ranked-bar-list`
- Spec file: `src/components/data-display/ranked-bar-list/ranked-bar-list.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/ranked-bar-list/ranked-bar-list.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-ranked-bar-list`
- [x] Renders `bx-ranked-bar-list` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-ranked-bar-list`: settings

- [ ] `items` (`RankedBarItem[]`, default `[]`): what it changes
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `numbered` (`boolean`, default `false`): what it changes; the attribute `numbered`, which the component writes back
- [ ] `size` (`string`, default `'medium'`): what it changes; the attribute `size`, which the component writes back

### `bx-ranked-bar-list`: parts

- [x] part `bar`: The full-width track, hidden from assistive technology.
- [x] part `base`: The ordered list.
- [x] part `fill`: The proportional part of the bar.
- [x] part `item`: One item.
- [x] part `label`: The name of the item.
- [x] part `value`: The figure of the item.

### `bx-ranked-bar-list`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-ranked-bar-list--numbered`
- [x] modifier `.bx-ranked-bar-list--sm`
- [x] the classes of its parts: `__bar`, `__fill`, `__item`, `__label`, `__value`
