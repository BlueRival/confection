# column-chooser

- Kind: component of the group data-display
- Element: `src/components/data-display/column-chooser`
- Spec file: `src/components/data-display/column-chooser/column-chooser.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/column-chooser/column-chooser.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-column-chooser`
- [x] Renders `bx-column-chooser` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-column-chooser`: settings

- [x] `align` (`string`, default `'start'`): what it changes; the attribute `align`, which the component writes back
- [ ] `columns` (`ChooserColumn[]`, default `[]`): what it changes
- [ ] `defaultHidden` (`string[]`, default `[]`): what it changes
- [ ] `hidden` (`string[]`, default `[]`): what it changes
- [x] `iconOnly` (`boolean`, default `false`): what it changes; the attribute `icon-only`, which the component writes back
- [x] `label` (`string`, default `'Columns'`): what it changes; the attribute `label`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back

### `bx-column-chooser`: events

- [ ] `bx-columns-change` (detail `{ hidden: string[]; visible: string[]; }`): A column was shown or hidden. `detail.hidden` lists the hidden keys and `detail.visible` lists the shown keys, in table order.

### `bx-column-chooser`: parts

- [x] part `option`: One checkbox row.
- [x] part `panel`: The popover with the checkboxes.
- [x] part `reset`: The button that restores the default columns.
- [x] part `status`: The text that counts the shown columns.
- [x] part `trigger`: The button that opens the panel.

### `bx-column-chooser`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-column-chooser--end`
- [x] modifier `.bx-column-chooser--open`
- [x] the classes of its parts: `__chevron`, `__footer`, `__legend`, `__list`, `__panel`, `__status`
