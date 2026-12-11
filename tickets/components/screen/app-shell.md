# app-shell

- Kind: component of the group screen
- Element: `src/components/screen/app-shell`
- Spec file: `src/components/screen/app-shell/app-shell.spec.ts`
- Run: `npm run test:elements -- src/components/screen/app-shell/app-shell.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-app-shell`
- [x] Renders `bx-app-shell` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-app-shell`: settings

- [ ] `density` (`string`, default `'default'`): what it changes; the attribute `density`, which the component writes back
- [ ] `paneLabel` (`string`, default `'Supporting information'`): what it changes; the attribute `pane-label`
- [x] `skipLabel` (`string`, default `'Skip to main content'`): what it changes; the attribute `skip-label`

### `bx-app-shell`: slots

- [x] the default slot: The main region: a `bx-page-header` and the content of the screen. Each child is spaced as one block.
- [ ] slot `banner`: A banner along the top edge. It scrolls away with the page.
- [x] slot `footer`: The app footer, a `bx-app-footer`.
- [x] slot `header`: The app header, a `bx-app-header`. It sticks to the top from the default range.
- [x] slot `nav`: The side navigation, a `bx-side-navigation`. Leave it empty for a screen without navigation.
- [x] slot `pane`: A supporting pane after the main region, such as help or related links.

### `bx-app-shell`: parts

- [ ] part `banner`: The region of the banner.
- [x] part `base`: The frame.
- [x] part `body`: The area between the header and the footer.
- [x] part `footer`: The region of the footer.
- [x] part `header`: The region of the header.
- [x] part `main`: The main landmark.
- [x] part `nav`: The region of the side navigation.
- [x] part `pane`: The supporting pane, a complementary landmark.
- [x] part `skip-link`: The link that moves focus to the main region.
- [x] part `work`: The area that holds the main region and the pane.

### `bx-app-shell`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-app-shell--no-nav`
- [ ] the classes of its parts: `__actions`, `__body`, `__content`, `__footer`, `__header`, `__main`, `__nav`, `__page-header`, `__pane`, `__titles`, `__work`
