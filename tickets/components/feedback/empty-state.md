# empty-state

- Kind: component of the group feedback
- Element: `src/components/feedback/empty-state`
- Spec file: `src/components/feedback/empty-state/empty-state.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/empty-state/empty-state.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-empty-state`
- [x] Renders `bx-empty-state` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-empty-state`: settings

- [ ] `bordered` (`boolean`, default `false`): what it changes; the attribute `bordered`, which the component writes back
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `iconName` (`IconName`, default `'folder'`): what it changes; the attribute `icon-name`

### `bx-empty-state`: slots

- [ ] the default slot: The text: why the area is empty and what happens next, in 1 or 2 sentences.
- [ ] slot `actions`: The buttons: one primary action and one tertiary link.

### `bx-empty-state`: parts

- [ ] part `actions`: The actions row.
- [ ] part `art`: The circle that holds the icon.
- [ ] part `base`: The empty state.
- [ ] part `text`: The text region.
- [ ] part `title`: The heading element.

### `bx-empty-state`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-empty-state--bordered`
- [ ] the classes of its parts: `__actions`, `__art`, `__icon`, `__text`, `__title`
