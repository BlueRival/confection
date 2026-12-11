# app-footer

- Kind: component of the group navigation
- Element: `src/components/navigation/app-footer`
- Spec file: `src/components/navigation/app-footer/app-footer.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/app-footer/app-footer.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-app-footer`
- [x] Renders `bx-app-footer` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-app-footer`: settings

- [x] `accountName` (`string`, default `''`): what it changes; the attribute `account-name`
- [x] `copyright` (`string`, default `''`): what it changes; the attribute `copyright`
- [x] `hideBrandBand` (`boolean`, default `false`): what it changes; the attribute `hide-brand-band`, which the component writes back
- [ ] `metaLinks` (`FooterLink[]`, default `structuredClone(DEFAULTS.metaLinks)`): what it changes
- [ ] `sections` (`FooterSection[]`, default `[]`): what it changes
- [ ] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-app-footer`: slots

- [ ] slot `logo`: An img with the logo, supplied by the consumer and used as supplied. Use the mark on a light surface and the lockup on a dark one.

### `bx-app-footer`: parts

- [x] part `band`: 
- [x] part `footer`: The native footer element.
- [x] part `identifier`: The site identifier.
- [x] part `legal`: The row with the copyright line.
- [x] part `sections`: The area that holds the link columns.

### `bx-app-footer`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-app-footer--default`
- [x] modifier `.bx-app-footer--light`
- [ ] the classes of its parts: `__grid`, `__heading`, `__identifier`, `__inner`, `__legal`, `__link`, `__list`, `__logo`, `__section`, `__sections`
