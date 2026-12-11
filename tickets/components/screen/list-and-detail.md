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

- [x] `backLabel` (`string`, default `'Back to the list'`): what it changes; the attribute `back-label`
- [x] `detailEyebrow` (`string`, default `''`): what it changes; the attribute `detail-eyebrow`
- [ ] `emptyText` (`string`, default `'Select an item to see its details.'`): what it changes; the attribute `empty-text`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `selected` (`string`, default `''`): what it changes; the attribute `selected`, which the component writes back
- [x] `status` (`string`, default `''`): what it changes; the attribute `status`
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`
- [x] `view` (`string`, default `'list'`): what it changes; the attribute `view`, which the component writes back

### `bx-list-and-detail`: events

- [ ] `bx-select` (detail `{ value: string; }`): The reader chose a record, with the pointer or the keyboard. The detail holds `value`.
- [ ] `bx-view-change` (detail `{ view: string; }`): The view changed below the wide range. The detail holds `view`, `list` or `detail`.

### `bx-list-and-detail`: slots

- [x] the default slot: The body of the detail: the facts and the sections about the selected record.
- [x] slot `actions`: The actions on the selected record. The first one is the primary action.
- [x] slot `status`: The status of the selected record, shown next to its title, as a status pill.

### `bx-list-and-detail`: parts

- [x] part `actions`: The region of the actions.
- [x] part `back`: The button that returns from the detail to the list.
- [x] part `base`: The layout.
- [x] part `detail`: The pane of the selected record.
- [x] part `detail-header`: The header of the detail.
- [x] part `detail-title`: The heading of the detail, which takes focus when the detail view opens.
- [x] part `empty`: The message of the detail when no record is selected.
- [x] part `eyebrow`: The line above the title of the detail.
- [x] part `item`: One record of the list, an option.
- [x] part `list`: The listbox.
- [x] part `list-header`: The header of the list.
- [x] part `list-pane`: The pane that holds the list header and the list.
- [x] part `list-title`: The heading of the list.
- [x] part `summary`: The count of the records.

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

- [x] the classes of its parts: `__actions`, `__back`, `__back-icon`, `__detail`, `__detail-header`, `__detail-title`, `__empty`, `__heading`, `__item`, `__item-aside`, `__item-meta`, `__item-title`, `__list`, `__list-header`, `__list-pane`
- [ ] the states it styles by attribute: `aria-selected`, `data-view`
