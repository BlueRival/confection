# tabs

- Kind: component of the group navigation
- Element: `src/components/navigation/tabs`
- Spec file: `src/components/navigation/tabs/tabs.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/tabs/tabs.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-tabs`, `bx-tabs-panel`
- [x] Renders `bx-tabs` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-tabs`: settings

- [x] `label` (`string | undefined`): what it changes; the attribute `label`
- [x] `selected` (`number`, default `0`): what it changes; the attribute `selected`, which the component writes back
- [x] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-tabs`: events

- [ ] `bx-tab-change` (detail `{ index: number; }`): When the user selects a tab. `detail.index` is the zero-based index of the new tab.

### `bx-tabs`: slots

- [x] the default slot: The `bx-tabs-panel` elements.

### `bx-tabs`: parts

- [x] part `badge`: The count on a tab.
- [x] part `container`: The wrapper around the tab bar and the panels.
- [x] part `header`: The tab bar with its bottom hairline.
- [x] part `label`: The text of a tab.
- [x] part `tab`: One tab.
- [x] part `tablist`: The scrolling list of tabs.

### `bx-tabs`: what it listens for

- [ ] `bx-tabs-panel-update`

### `bx-tabs`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-tabs-panel`: settings

- [ ] `badge` (`string | undefined`): what it changes; the attribute `badge`, which the component writes back
- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `label` (`string | undefined`): what it changes; the attribute `label`, which the component writes back
- [ ] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-tabs-panel`: slots

- [ ] the default slot: The panel content.

### `bx-tabs-panel`: parts

- [ ] part `panel`: The padded wrapper around the content.

### `bx-tabs-panel`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-tabs--contained`
- [ ] modifier `.bx-tabs__list--fade-end`
- [ ] modifier `.bx-tabs__list--fade-start`
- [ ] modifier `.bx-tabs__panel--contained`
- [ ] the classes of its parts: `__badge`, `__header`, `__label`, `__list`, `__list--fade-end`, `__list--fade-start`, `__panel`, `__panel--contained`, `__tab`
- [ ] the states it styles by attribute: `aria-disabled`, `aria-selected`
