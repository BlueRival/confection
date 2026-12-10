# create-resource-flow

- Kind: component of the group page
- Element: `src/components/page/create-resource-flow`
- Spec file: `src/components/page/create-resource-flow/create-resource-flow.spec.ts`
- Run: `npm run test:elements -- src/components/page/create-resource-flow/create-resource-flow.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-create-resource-flow`
- [x] Renders `bx-create-resource-flow` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-create-resource-flow`: settings

- [ ] `busy` (`boolean`, default `false`): what it changes; the attribute `busy`, which the component writes back
- [ ] `cancelLabel` (`string`, default `'Cancel'`): what it changes; the attribute `cancel-label`
- [ ] `countText` (`string`, default `''`): what it changes; the attribute `count-text`
- [ ] `createLabel` (`string`, default `'Create'`): what it changes; the attribute `create-label`
- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `form` (`string`, default `'modal'`): what it changes; the attribute `form`, which the component writes back
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `lead` (`string`, default `''`): what it changes; the attribute `lead`
- [ ] `listLabel` (`string`, default `''`): what it changes; the attribute `list-label`
- [ ] `status` (`string`, default `''`): what it changes; the attribute `status`
- [ ] `trail` (`BreadcrumbLevel[]`, default `[]`): what it changes
- [ ] `view` (`string`, default `'list'`): what it changes; the attribute `view`, which the component writes back

### `bx-create-resource-flow`: events

- [ ] `bx-cancel` (detail `void`): The reader pressed Cancel, the close button of the modal, Escape, or the list level of the breadcrumb. Cancelable. Cancel it to keep the form open, for example to ask "Discard this service account?", and call `close()` when the reader agrees.
- [ ] `bx-close` (detail `void`): The form closed, because the reader cancelled or the page called `close()`.
- [ ] `bx-open` (detail `void`): The form opened, because the reader pressed the create button or the page called `open()`.
- [ ] `bx-submit` (detail `void`): The reader pressed the create button or pressed Enter in a field. The page reads its fields.

### `bx-create-resource-flow`: methods

- [ ] `close() => Promise<void>`: Closes the form, shows the list, and returns focus to the create button. It resolves when focus has moved.
- [ ] `open() => Promise<void>`: Opens the form. A modal opens as a dialog, and a page form replaces the list and takes focus on its heading.

### `bx-create-resource-flow`: slots

- [ ] the default slot: The list of existing items, normally a `bx-data-table`. It shows in the `list` view.
- [ ] slot `errors`: The `bx-error-summary` and the failure `bx-alert-banner`, shown above the fields.
- [ ] slot `fields`: The fields of the form: `bx-text-input`, `bx-select`, `bx-textarea`, or `bx-radio-group` tags.

### `bx-create-resource-flow`: parts

- [ ] part `actions`: The row of the Cancel and create buttons of the `page` form.
- [ ] part `base`: The flow.
- [ ] part `breadcrumb`: The breadcrumb of the `page` form.
- [ ] part `cancel-button`: The Cancel button.
- [ ] part `count`: The line that counts the items of the list.
- [ ] part `dialog`: The modal dialog of the `modal` form.
- [ ] part `form`: The form element of the `page` form.
- [ ] part `form-header`: The page header of the `page` form.
- [ ] part `header`: The page header of the list view.
- [ ] part `list`: The region of the list.
- [ ] part `primary-button`: The button that opens the form, at the end of the page header.
- [ ] part `status`: The polite status line that announces what was created.
- [ ] part `submit-button`: The button that creates the item.

### `bx-create-resource-flow`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-create-resource-flow__row--new`
- [ ] the classes of its parts: `__actions`, `__errors`, `__fields`, `__form`, `__list`, `__new-badge`, `__row--new`
