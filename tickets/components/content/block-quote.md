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

- [ ] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`
- [ ] `sourceLabel` (`string`, default `''`): what it changes; the attribute `source-label`

### `bx-block-quote`: slots

- [ ] the default slot: The quoted passage, exactly as the source wrote it. Use one `p` element for each paragraph.

### `bx-block-quote`: parts

- [ ] part `base`: The figure that holds the quote and its attribution.
- [ ] part `cite`: The name of the person or document quoted.
- [ ] part `detail`: The detail and the source label, each after a thin rule.
- [ ] part `quote`: The blockquote element.
- [ ] part `source`: The attribution line.

### `bx-block-quote`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__cite`, `__detail`, `__source`, `__text`
