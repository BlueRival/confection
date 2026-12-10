# pull-quote

- Kind: component of the group content
- Element: `src/components/content/pull-quote`
- Spec file: `src/components/content/pull-quote/pull-quote.spec.ts`
- Run: `npm run test:elements -- src/components/content/pull-quote/pull-quote.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-pull-quote`
- [x] Renders `bx-pull-quote` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-pull-quote`: settings

- [ ] `centered` (`boolean`, default `false`): what it changes; the attribute `centered`, which the component writes back
- [ ] `detail` (`string`, default `''`): what it changes; the attribute `detail`
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`

### `bx-pull-quote`: slots

- [ ] the default slot: The excerpt, 25 words or fewer, which also appears in the page text.

### `bx-pull-quote`: parts

- [ ] part `base`: The figure that holds the excerpt and its source.
- [ ] part `cite`: The name.
- [ ] part `detail`: The detail under the name.
- [ ] part `quote`: The blockquote element.
- [ ] part `source`: The line that names who said it.

### `bx-pull-quote`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-pull-quote--centered`
- [ ] the classes of its parts: `__cite`, `__source`, `__text`
