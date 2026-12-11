# dashboard

- Kind: component of the group screen
- Element: `src/components/screen/dashboard`
- Spec file: `src/components/screen/dashboard/dashboard.spec.ts`
- Run: `npm run test:elements -- src/components/screen/dashboard/dashboard.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-dashboard`, `bx-dashboard-card`
- [x] Renders `bx-dashboard` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-dashboard`: settings

- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back

### `bx-dashboard`: slots

- [x] the default slot: The cards, as `bx-dashboard-card` tags.
- [x] slot `controls`: The controls of the page: a period filter and an export button.
- [x] slot `kpi`: The strip of key figures above the cards.

### `bx-dashboard`: parts

- [x] part `base`: The dashboard.
- [ ] part `controls`: The region of the controls.
- [x] part `grid`: The grid of cards.
- [x] part `header`: The page header.
- [x] part `kpi`: The region of the key figures.

### `bx-dashboard`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-dashboard-card`: settings

- [ ] `columns` (`number`, default `1`): what it changes; the attribute `columns`, which the component writes back
- [ ] `freshness` (`string`, default `''`): what it changes; the attribute `freshness`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `linkHref` (`string`, default `'#'`): what it changes; the attribute `link-href`
- [ ] `linkLabel` (`string`, default `''`): what it changes; the attribute `link-label`
- [ ] `message` (`string`, default `''`): what it changes; the attribute `message`
- [ ] `span` (`string`, default `'12'`): what it changes; the attribute `span`, which the component writes back

### `bx-dashboard-card`: slots

- [ ] the default slot: The body of the card.

### `bx-dashboard-card`: parts

- [ ] part `base`: The card surface.
- [ ] part `body`: The region of the body.
- [ ] part `footer`: The region of the link.
- [ ] part `freshness`: The line that says when the data was updated and where it comes from.
- [ ] part `header`: The region of the title and the freshness line.
- [ ] part `link`: The link to the report.
- [ ] part `message`: The one message of the card.
- [ ] part `title`: The heading of the card.

### `bx-dashboard-card`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__body`, `__card`, `__card-footer`, `__card-header`, `__content`, `__controls`, `__grid`, `__message`
- [ ] the states it styles by attribute: `data-columns`
