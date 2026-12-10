# icon

- Kind: icons
- Element: `src/shared/icon`
- Spec file: `src/shared/icon/icon.spec.ts`
- Run: `npm run test:elements -- src/shared/icon/icon.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Each icon has one or more shapes
- [x] Each icon has search terms, and no terms are for an icon that is not there

## Tests to write

- [ ] The icon element: with a label it has the role and the name of an image, and without one it is hidden from assistive technology
- [ ] The icon element: its class, and the shapes of the name it is given
- [ ] The search of the icons by a term
- [ ] The colors an icon can take, with the brand colors of the tokens
