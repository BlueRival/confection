# exit-this-page

- Kind: component of the group brand-identity
- Element: `src/components/brand-identity/exit-this-page`
- Spec file: `src/components/brand-identity/exit-this-page/exit-this-page.spec.ts`
- Run: `npm run test:elements -- src/components/brand-identity/exit-this-page/exit-this-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-exit-this-page`
- [x] Renders `bx-exit-this-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-exit-this-page`: settings

- [x] `hint` (`string`, default `'Press Shift 3 times'`): what it changes; the attribute `hint`
- [x] `href` (`string`, default `'https://www.google.com'`): what it changes; the attribute `href`
- [x] `label` (`string`, default `'Exit this page'`): what it changes; the attribute `label`

### `bx-exit-this-page`: events

- [ ] `bx-exit` (detail `{ reason: string; }`): Before the page is replaced. Cancelable. `detail.reason` is `click`, `keyboard`, or `method`.

### `bx-exit-this-page`: methods

- [ ] `exit(reason?: string) => Promise<boolean>`: Fires the cancelable bx-exit event, then replaces the page. Returns false when a listener canceled the exit.

### `bx-exit-this-page`: parts

- [x] part `bar`: The area that takes pointer input.
- [x] part `container`: The fixed strip.
- [x] part `hint`: The hint text, which also shows the Shift count.
- [x] part `label`: The label text.
- [x] part `link`: The link that carries the label and hint.
- [x] part `offset`: The spacer in the page flow that keeps the page header clear of the bar.
- [x] part `status`: The visually hidden live region.

### `bx-exit-this-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] the classes of its parts: `__bar`, `__hint`, `__label`, `__link`, `__offset`, `__status`
