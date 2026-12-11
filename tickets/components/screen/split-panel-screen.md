# split-panel-screen

- Kind: component of the group screen
- Element: `src/components/screen/split-panel-screen`
- Spec file: `src/components/screen/split-panel-screen/split-panel-screen.spec.ts`
- Run: `npm run test:elements -- src/components/screen/split-panel-screen/split-panel-screen.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-split-panel-screen`, `bx-split-panel-trigger`
- [x] Renders `bx-split-panel-screen` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-split-panel-screen`: settings

- [x] `backLabel` (`string`, default `'Back'`): what it changes; the attribute `back-label`
- [x] `closeLabel` (`string`, default `'Close panel'`): what it changes; the attribute `close-label`
- [x] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `loading` (`boolean`, default `false`): what it changes; the attribute `loading`, which the component writes back
- [ ] `loadingLabel` (`string`, default `'Loading the panel'`): what it changes; the attribute `loading-label`
- [x] `open` (`boolean`, default `false`): what it changes; the attribute `open`, which the component writes back
- [x] `panelHeading` (`string`, default `''`): what it changes; the attribute `panel-heading`
- [x] `size` (`number`, default `33`): what it changes; the attribute `size`
- [x] `status` (`string`, default `''`): what it changes; the attribute `status`
- [x] `variant` (`string`, default `'side'`): what it changes; the attribute `variant`, which the component writes back

### `bx-split-panel-screen`: events

- [ ] `bx-close` (detail `void`): The reader closed the panel, with the close button, the back button, or Escape.
- [ ] `bx-resize` (detail `{ size: number; }`): The panel size changed. The detail holds `size`, in percent.

### `bx-split-panel-screen`: slots

- [x] the default slot: The main content, normally a table of records.
- [x] slot `panel`: The body of the panel. Not drawn while `loading` is set.

### `bx-split-panel-screen`: parts

- [x] part `back`: The button that returns from the panel to the main content below the wide range.
- [x] part `base`: The screen.
- [x] part `body`: The grid that holds the main content, the divider, and the panel.
- [x] part `close-button`: The button that closes the panel from the wide range up.
- [x] part `divider`: The separator the reader moves to resize the panel.
- [x] part `main`: The region of the main content.
- [x] part `panel`: The panel, a complementary landmark named by its title.
- [x] part `panel-body`: The region of the panel body.
- [x] part `panel-header`: The header of the panel.
- [x] part `title`: The title of the panel, which takes focus when the panel opens.

### `bx-split-panel-screen`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-split-panel-trigger`: settings

- [ ] `action` (`string`, default `'Show details'`): what it changes; the attribute `action`
- [ ] `expanded` (`boolean`, default `false`): what it changes; the attribute `expanded`, which the component writes back

### `bx-split-panel-trigger`: slots

- [ ] the default slot: The name of the record.

### `bx-split-panel-trigger`: parts

- [ ] part `base`: The button.
- [ ] part `hidden-text`: The visually hidden text that says what the button does.

### `bx-split-panel-trigger`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__back`, `__back-icon`, `__body`, `__close-button`, `__divider`, `__main`, `__panel`, `__panel-body`, `__panel-header`, `__title`, `__trigger`
- [ ] the states it styles by attribute: `aria-expanded`, `aria-orientation`, `data-dragging`, `data-panel`, `data-variant`
