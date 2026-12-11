# agenda-item

- Kind: component of the group slides
- Element: `src/components/slides/agenda-item`
- Spec file: `src/components/slides/agenda-item/agenda-item.spec.ts`
- Run: `npm run test:elements -- src/components/slides/agenda-item/agenda-item.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-agenda-item`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [x] modifier `.bx-agenda-item--on-brand`
- [x] the classes of its parts: `__body`, `__current-label`, `__duration`, `__number`, `__title`
- [ ] the states it styles by attribute: `aria-current`
