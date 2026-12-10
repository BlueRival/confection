# capability-map-slide

- Kind: component of the group slides
- Element: `src/components/slides/capability-map-slide`
- Spec file: `src/components/slides/capability-map-slide/capability-map-slide.spec.ts`
- Run: `npm run test:elements -- src/components/slides/capability-map-slide/capability-map-slide.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Its stylesheet styles the class `bx-capability-map-slide`
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### Stylesheet

- [ ] modifier `.bx-capability-map-slide__cell--building`
- [ ] modifier `.bx-capability-map-slide__cell--in-production`
- [ ] modifier `.bx-capability-map-slide__cell--not-planned`
- [ ] modifier `.bx-capability-map-slide__cell--planned`
- [ ] modifier `.bx-capability-map-slide__map--cols-2`
- [ ] modifier `.bx-capability-map-slide__map--cols-3`
- [ ] modifier `.bx-capability-map-slide__map--cols-4`
- [ ] modifier `.bx-capability-map-slide__status--building`
- [ ] modifier `.bx-capability-map-slide__status--in-production`
- [ ] modifier `.bx-capability-map-slide__status--not-planned`
- [ ] modifier `.bx-capability-map-slide__swatch--building`
- [ ] modifier `.bx-capability-map-slide__swatch--in-production`
- [ ] modifier `.bx-capability-map-slide__swatch--not-planned`
- [ ] modifier `.bx-capability-map-slide__swatch--planned`
- [ ] the classes of its parts: `__cell`, `__cell--building`, `__cell--in-production`, `__cell--not-planned`, `__cell--planned`, `__cells`, `__domain`, `__domain-header`, `__legend`, `__legend-item`, `__map`, `__map--cols-2`, `__map--cols-3`, `__map--cols-4`, `__name`, `__status`, `__status--building`, `__status--in-production`, `__status--not-planned`, `__swatch`, `__swatch--building`, `__swatch--in-production`, `__swatch--not-planned`, `__swatch--planned`
