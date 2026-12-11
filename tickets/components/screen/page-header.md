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

- [x] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `lead` (`string`, default `''`): what it changes; the attribute `lead`

### `bx-page-header`: slots

- [x] slot `actions`: The actions of the page. The first button is the primary action.

### `bx-page-header`: parts

- [x] part `actions`: The region of the actions.
- [x] part `base`: The header.
- [x] part `eyebrow`: The line above the title that names the service or the section.
- [x] part `lead`: The lead text under the title.
- [x] part `title`: The title, a heading.
- [x] part `titles`: The group of the eyebrow, the title, and the lead text.

### `bx-page-header`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does
