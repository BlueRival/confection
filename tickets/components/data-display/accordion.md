# accordion

- Kind: component of the group data-display
- Element: `src/components/data-display/accordion`
- Spec file: `src/components/data-display/accordion/accordion.spec.ts`
- Run: `npm run test:elements -- src/components/data-display/accordion/accordion.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-accordion`, `bx-accordion-item`
- [x] Renders `bx-accordion` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-accordion`: settings

- [ ] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `showAll` (`boolean`, default `false`): what it changes; the attribute `show-all`, which the component writes back
- [ ] `single` (`boolean`, default `false`): what it changes; the attribute `single`, which the component writes back

### `bx-accordion`: slots

- [x] the default slot: The `bx-accordion-item` children.

### `bx-accordion`: parts

- [x] part `base`: The list that holds the items.
- [x] part `controls`: The row that holds the show all control.
- [x] part `toggle-all`: The show all and hide all button.

### `bx-accordion`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-accordion-item`: settings

- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back

### `bx-accordion-item`: events

- [ ] `bx-toggle` (detail `{ open: boolean; }`): The section opened or closed. `detail.open` is the new state.

### `bx-accordion-item`: methods

- [ ] `setOpen(open: boolean, emit?: boolean) => Promise<void>`: Opens or closes the section. Pass `emit` to fire `bx-toggle`.

### `bx-accordion-item`: slots

- [ ] the default slot: The section content.

### `bx-accordion-item`: parts

- [ ] part `content`: The padded content box.
- [ ] part `heading`: The heading element that holds the trigger.
- [ ] part `icon`: The chevron.
- [ ] part `item`: The outer block.
- [ ] part `panel`: The region that holds the content.
- [ ] part `trigger`: The button that opens and closes the section.

### `bx-accordion-item`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-accordion__item--open`
- [ ] modifier `.bx-accordion__panel--collapsible`
- [ ] modifier `.bx-accordion__panel--open`
- [ ] the classes of its parts: `__clip`, `__content`, `__controls`, `__heading`, `__icon`, `__item`, `__item--open`, `__panel--collapsible`, `__panel--open`, `__title`, `__toggle-all`, `__trigger`
