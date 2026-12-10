# app-header

- Kind: component of the group navigation
- Element: `src/components/navigation/app-header`
- Spec file: `src/components/navigation/app-header/app-header.spec.ts`
- Run: `npm run test:elements -- src/components/navigation/app-header/app-header.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-app-header`
- [x] Renders `bx-app-header` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-app-header`: settings

- [ ] `accountName` (`string`, default `''`): what it changes; the attribute `account-name`
- [ ] `hideBrandBand` (`boolean`, default `false`): what it changes; the attribute `hide-brand-band`, which the component writes back
- [ ] `href` (`string | undefined`): what it changes; the attribute `href`
- [ ] `menuLabel` (`string`, default `'Menu'`): what it changes; the attribute `menu-label`
- [ ] `menuOpen` (`boolean`, default `false`): what it changes; the attribute `menu-open`, which the component writes back
- [ ] `serviceName` (`string`, default `''`): what it changes; the attribute `service-name`
- [ ] `variant` (`string`, default `'default'`): what it changes; the attribute `variant`, which the component writes back

### `bx-app-header`: events

- [ ] `bx-toggle` (detail `{ open: boolean; }`): When the navigation panel opens or closes. The detail holds `open`.

### `bx-app-header`: slots

- [ ] slot `actions`: Buttons for the user menu and help.
- [ ] slot `logo`: An img with the logo, supplied by the consumer and used as supplied. Use the mark on a light surface and the lockup on a dark one.
- [ ] slot `navigation`: The main sections, normally a `bx-primary-navigation` with `variant="on-brand"`.
- [ ] slot `search`: A search field.

### `bx-app-header`: parts

- [ ] part `band`: The brand band along the top edge.
- [ ] part `bar`: The bar that holds the content.
- [ ] part `header`: The native header element.
- [ ] part `identity`: The account and service name, a link when `href` is set.
- [ ] part `menu-button`: The button that opens the navigation panel.
- [ ] part `navigation`: The wrapper of the navigation slot, which is the panel below the wide range.

### `bx-app-header`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-app-header--collapsible`
- [ ] modifier `.bx-app-header--light`
- [ ] modifier `.bx-app-header--menu-open`
- [ ] the classes of its parts: `__account`, `__action`, `__actions`, `__bar`, `__icon`, `__identity`, `__inner`, `__logo`, `__logo-slot`, `__menu-button`, `__navigation`, `__search`, `__service`, `__start`
