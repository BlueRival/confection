# page-header

- Kind: component of the group screen
- Element: `src/components/screen/page-header`
- Spec file: `src/components/screen/page-header/page-header.spec.ts`
- Run: `npm run test:elements -- src/components/screen/page-header/page-header.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-page-header`
- [x] Renders `bx-page-header` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-page-header`: settings

- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `lead` (`string`, default `''`): what it changes; the attribute `lead`

### `bx-page-header`: slots

- [ ] slot `actions`: The actions of the page. The first button is the primary action.

### `bx-page-header`: parts

- [ ] part `actions`: The region of the actions.
- [ ] part `base`: The header.
- [ ] part `eyebrow`: The line above the title that names the service or the section.
- [ ] part `lead`: The lead text under the title.
- [ ] part `title`: The title, a heading.
- [ ] part `titles`: The group of the eyebrow, the title, and the lead text.

### `bx-page-header`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does
