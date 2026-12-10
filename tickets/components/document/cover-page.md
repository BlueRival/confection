# cover-page

- Kind: component of the group document
- Element: `src/components/document/cover-page`
- Spec file: `src/components/document/cover-page/cover-page.spec.ts`
- Run: `npm run test:elements -- src/components/document/cover-page/cover-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-cover-page`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-cover-page--brand`
- [ ] the classes of its parts: `__body`, `__eyebrow`, `__fact`, `__facts`, `__label`, `__logo`, `__subtitle`, `__title`, `__title-area`, `__value`
