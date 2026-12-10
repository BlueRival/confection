# summary-card

- Kind: component of the group cards
- Element: `src/components/cards/summary-card`
- Spec file: `src/components/cards/summary-card/summary-card.spec.ts`
- Run: `npm run test:elements -- src/components/cards/summary-card/summary-card.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-summary-card`
- [x] Renders `bx-summary-card` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-summary-card`: settings

- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `3`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `href` (`string`, default `''`): what it changes; the attribute `href`
- [ ] `linkText` (`string`, default `''`): what it changes; the attribute `link-text`
- [ ] `rows` (`SummaryRow[]`, default `[]`): what it changes
- [ ] `skeletonActive` (`boolean`, default `false`): what it changes; the attribute `skeleton-active`, which the component writes back
- [ ] `skeletonRows` (`number`, default `5`): what it changes; the attribute `skeleton-rows`
- [ ] `variant` (`string`, default `'outlined'`): what it changes; the attribute `variant`, which the component writes back

### `bx-summary-card`: methods

- [ ] `skeleton(on: boolean, options?: { cascade?: boolean; }) => Promise<void>`: Sets the flag of this component. `skeleton(true)` is this component alone, with the parts it draws itself. `skeleton(true, { cascade: true })` is also every component placed inside it. `skeleton(false, { cascade: true })` says this component and what is placed inside it are loaded, whatever is above. `skeleton(false)` removes the flag of this component, and it follows what is above again.

### `bx-summary-card`: parts

- [ ] part `base`: The card surface.
- [ ] part `eyebrow`: The category line above the heading.
- [ ] part `footer`: The region that holds the link.
- [ ] part `header`: The region that holds the eyebrow and the heading.
- [ ] part `icon`: The arrow icon at the end of the link.
- [ ] part `label`: The label of a row.
- [ ] part `link`: The link to the full record.
- [ ] part `row`: One label and one value.
- [ ] part `rows`: The description list that holds the rows.
- [ ] part `skeleton`: 
- [ ] part `title`: The heading element.
- [ ] part `value`: The value of a row.

### `bx-summary-card`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__footer`, `__icon`, `__label`, `__link`, `__link-skeleton`, `__row`, `__rows`, `__value`
