# footnote

- Kind: component of the group content
- Element: `src/components/content/footnote`
- Spec file: `src/components/content/footnote/footnote.spec.ts`
- Run: `npm run test:elements -- src/components/content/footnote/footnote.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-footnote`, `bx-footnote-item`, `bx-footnote-ref`
- [x] Renders `bx-footnote` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-footnote`: settings

- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back

### `bx-footnote`: slots

- [ ] the default slot: The notes: `bx-footnote-item` elements.

### `bx-footnote`: parts

- [ ] part `base`: The notes section.
- [ ] part `list`: The list of notes, an `ol` element.
- [ ] part `title`: The heading, at `heading-level`.

### `bx-footnote`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-footnote-item`: settings

- [ ] `number` (`number`, default `0`): what it changes; the attribute `number`
- [ ] `reference` (`string`, default `''`): what it changes; the attribute `reference`

### `bx-footnote-item`: slots

- [ ] the default slot: The text of the note. It may hold links.

### `bx-footnote-item`: parts

- [ ] part `backlink`: The link back to the reference mark. Not drawn when `reference` is empty.
- [ ] part `base`: The note.
- [ ] part `text`: The paragraph that holds the text and the backlink.

### `bx-footnote-item`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-footnote-ref`: settings

- [ ] `note` (`string`, default `''`): what it changes; the attribute `note`

### `bx-footnote-ref`: slots

- [ ] the default slot: The number of the footnote.

### `bx-footnote-ref`: parts

- [ ] part `base`: The `sup` element.
- [ ] part `link`: The link to the note.

### `bx-footnote-ref`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__backlink`, `__item`, `__list`, `__ref`, `__text`, `__title`
