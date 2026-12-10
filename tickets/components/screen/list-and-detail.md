# list-and-detail

- Kind: component of the group screen
- Element: `src/components/screen/list-and-detail`
- Spec file: `src/components/screen/list-and-detail/list-and-detail.spec.ts`
- Run: `npm run test:elements -- src/components/screen/list-and-detail/list-and-detail.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-list-and-detail`, `bx-list-and-detail-item`
- [x] Renders `bx-list-and-detail` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-list-and-detail`: settings

- [ ] `backLabel` (`string`, default `'Back to the list'`): what it changes; the attribute `back-label`
- [ ] `detailEyebrow` (`string`, default `''`): what it changes; the attribute `detail-eyebrow`
- [ ] `emptyText` (`string`, default `'Select an item to see its details.'`): what it changes; the attribute `empty-text`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `label` (`string`, default `''`): what it changes; the attribute `label`
- [ ] `selected` (`string`, default `''`): what it changes; the attribute `selected`, which the component writes back
- [ ] `status` (`string`, default `''`): what it changes; the attribute `status`
- [ ] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [ ] `view` (`string`, default `'list'`): what it changes; the attribute `view`, which the component writes back

### `bx-list-and-detail`: events

- [ ] `bx-select` (detail `{ value: string; }`): The reader chose a record, with the pointer or the keyboard. The detail holds `value`.
- [ ] `bx-view-change` (detail `{ view: string; }`): The view changed below the wide range. The detail holds `view`, `list` or `detail`.

### `bx-list-and-detail`: slots

- [ ] the default slot: The body of the detail: the facts and the sections about the selected record.
- [ ] slot `actions`: The actions on the selected record. The first one is the primary action.
- [ ] slot `status`: The status of the selected record, shown next to its title, as a status pill.

### `bx-list-and-detail`: parts

- [ ] part `actions`: The region of the actions.
- [ ] part `back`: The button that returns from the detail to the list.
- [ ] part `base`: The layout.
- [ ] part `detail`: The pane of the selected record.
- [ ] part `detail-header`: The header of the detail.
- [ ] part `detail-title`: The heading of the detail, which takes focus when the detail view opens.
- [ ] part `empty`: The message of the detail when no record is selected.
- [ ] part `eyebrow`: The line above the title of the detail.
- [ ] part `item`: One record of the list, an option.
- [ ] part `list`: The listbox.
- [ ] part `list-header`: The header of the list.
- [ ] part `list-pane`: The pane that holds the list header and the list.
- [ ] part `list-title`: The heading of the list.
- [ ] part `summary`: The count of the records.

### `bx-list-and-detail`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-list-and-detail-item`: settings

- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `meta` (`string`, default `''`): what it changes; the attribute `meta`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-list-and-detail-item`: slots

- [ ] the default slot: The status of the record, as a status pill.

### `bx-list-and-detail-item`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__actions`, `__back`, `__back-icon`, `__detail`, `__detail-header`, `__detail-title`, `__empty`, `__heading`, `__item`, `__item-aside`, `__item-meta`, `__item-title`, `__list`, `__list-header`, `__list-pane`
- [ ] the states it styles by attribute: `aria-selected`, `data-view`
