# settings-screen

- Kind: component of the group screen
- Element: `src/components/screen/settings-screen`
- Spec file: `src/components/screen/settings-screen/settings-screen.spec.ts`
- Run: `npm run test:elements -- src/components/screen/settings-screen/settings-screen.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-settings-screen`, `bx-settings-actions`, `bx-settings-row`, `bx-settings-section`
- [x] Renders `bx-settings-screen` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-settings-screen`: settings

- [ ] `group` (`string`, default `''`): what it changes; the attribute `group`, which the component writes back
- [ ] `navLabel` (`string`, default `'Settings groups'`): what it changes; the attribute `nav-label`

### `bx-settings-screen`: events

- [ ] `bx-group-change` (detail `{ group: string; }`): The reader chose a section in the navigation. The detail holds `group`.

### `bx-settings-screen`: methods

- [ ] `goTo(name: string) => Promise<void>`: Makes the section named `name` current, scrolls to it, and moves focus to its heading.

### `bx-settings-screen`: slots

- [ ] the default slot: The sections, as `bx-settings-section` tags.

### `bx-settings-screen`: parts

- [ ] part `base`: The screen.
- [ ] part `nav`: The region of the navigation.
- [ ] part `sections`: The column of sections.

### `bx-settings-screen`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-settings-actions`: settings

- [ ] `saved` (`boolean`, default `false`): what it changes; the attribute `saved`, which the component writes back
- [ ] `status` (`string`, default `''`): what it changes; the attribute `status`

### `bx-settings-actions`: slots

- [ ] the default slot: The buttons: Save, then Cancel.

### `bx-settings-actions`: parts

- [ ] part `base`: The row, set apart from the fields by a rule.
- [ ] part `status`: The status line.

### `bx-settings-actions`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-settings-row`: settings

- [ ] `description` (`string`, default `''`): what it changes; the attribute `description`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`

### `bx-settings-row`: slots

- [ ] the default slot: The action: a button.

### `bx-settings-row`: parts

- [ ] part `base`: The row.
- [ ] part `description`: The line under the title.
- [ ] part `text`: The title and the description.
- [ ] part `title`: The title of the setting.

### `bx-settings-row`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-settings-section`: settings

- [ ] `description` (`string`, default `''`): what it changes; the attribute `description`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `2`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `icon` (`string`, default `''`): what it changes; the attribute `icon`
- [ ] `irreversible` (`boolean`, default `false`): what it changes; the attribute `irreversible`, which the component writes back
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`
- [ ] `saved` (`boolean`, default `false`): what it changes; the attribute `saved`, which the component writes back
- [ ] `status` (`string`, default `''`): what it changes; the attribute `status`

### `bx-settings-section`: methods

- [ ] `focusHeading() => Promise<void>`: Moves focus to the heading of the section.

### `bx-settings-section`: slots

- [ ] the default slot: The settings of the section.

### `bx-settings-section`: parts

- [ ] part `base`: The section surface.
- [ ] part `body`: The region of the settings.
- [ ] part `description`: The line under the heading that says what the section does.
- [ ] part `header`: The region of the heading and the description.
- [ ] part `status`: The status line under the settings.
- [ ] part `title`: The heading of the section, which takes focus when the navigation chooses the section.

### `bx-settings-section`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-settings-screen__section--irreversible`
- [ ] modifier `.bx-settings-screen__status--block`
- [ ] modifier `.bx-settings-screen__status--saved`
- [ ] the classes of its parts: `__description`, `__footer`, `__group`, `__heading`, `__nav`, `__row`, `__row-text`, `__row-title`, `__section`, `__section--irreversible`, `__section-header`, `__sections`, `__status`, `__status--block`, `__status--saved`, `__status-icon`
