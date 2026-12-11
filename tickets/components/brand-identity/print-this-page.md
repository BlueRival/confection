# print-this-page

- Kind: component of the group brand-identity
- Element: `src/components/brand-identity/print-this-page`
- Spec file: `src/components/brand-identity/print-this-page/print-this-page.spec.ts`
- Run: `npm run test:elements -- src/components/brand-identity/print-this-page/print-this-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-print-this-page`
- [x] Renders `bx-print-this-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-print-this-page`: settings

- [x] `label` (`string`, default `'Print this page'`): what it changes; the attribute `label`

### `bx-print-this-page`: events

- [ ] `bx-print` (detail `void`): When the button is pressed, before the print dialog opens. Cancelable.

### `bx-print-this-page`: parts

- [x] part `button`: The native button.
- [x] part `icon`: The icon.
- [x] part `label`: The label text.

### `bx-print-this-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__icon`
