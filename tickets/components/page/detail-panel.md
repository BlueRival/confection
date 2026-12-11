# detail-panel

- Kind: component of the group page
- Element: `src/components/page/detail-panel`
- Spec file: `src/components/page/detail-panel/detail-panel.spec.ts`
- Run: `npm run test:elements -- src/components/page/detail-panel/detail-panel.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-detail-panel`
- [x] Renders `bx-detail-panel` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-detail-panel`: settings

- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back

### `bx-detail-panel`: slots

- [x] the default slot: The content of the section: a `bx-key-value-list`, a `bx-progress-bar`, a table, or text.
- [x] slot `link`: A link beside the title.

### `bx-detail-panel`: parts

- [x] part `activity`: The history, an ordered list.
- [x] part `base`: The panel.
- [x] part `header`: The row of the title and the link. It is drawn only when there is a link.
- [x] part `item`: One entry of the history.
- [x] part `time`: The time of an entry.
- [x] part `title`: The title, a heading.

### `bx-detail-panel`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does
