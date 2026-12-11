# block-quote

- Kind: component of the group content
- Element: `src/components/content/block-quote`
- Spec file: `src/components/content/block-quote/block-quote.spec.ts`
- Run: `npm run test:elements -- src/components/content/block-quote/block-quote.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-block-quote`
- [x] Renders `bx-block-quote` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-block-quote`: settings

- [x] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [x] `name` (`string`, default `''`): what it changes; the attribute `name`
- [x] `sourceLabel` (`string`, default `''`): what it changes; the attribute `source-label`

### `bx-block-quote`: slots

- [x] the default slot: The quoted passage, exactly as the source wrote it. Use one `p` element for each paragraph.

### `bx-block-quote`: parts

- [x] part `base`: The figure that holds the quote and its attribution.
- [x] part `cite`: The name of the person or document quoted.
- [x] part `detail`: The detail and the source label, each after a thin rule.
- [x] part `quote`: The blockquote element.
- [x] part `source`: The attribution line.

### `bx-block-quote`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__cite`, `__detail`, `__source`, `__text`
