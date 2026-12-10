# slide-frame

- Kind: component of the group slides
- Element: `src/components/slides/slide-frame`
- Spec file: `src/components/slides/slide-frame/slide-frame.spec.ts`
- Run: `npm run test:elements -- src/components/slides/slide-frame/slide-frame.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-slide-frame`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-slide-frame--brand`
- [ ] modifier `.bx-slide-frame__header--centered`
- [ ] modifier `.bx-slide-frame__title--display-md`
- [ ] modifier `.bx-slide-frame__title--display-sm`
- [ ] the classes of its parts: `__body`, `__header`, `__header--centered`, `__lead`, `__source`, `__title`, `__title--display-md`, `__title--display-sm`
