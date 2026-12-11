# file-upload

- Kind: component of the group inputs
- Element: `src/components/inputs/file-upload`
- Spec file: `src/components/inputs/file-upload/file-upload.spec.ts`
- Run: `npm run test:elements -- src/components/inputs/file-upload/file-upload.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-file-upload`
- [x] Renders `bx-file-upload` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-file-upload`: settings

- [x] `accept` (`string`, default `''`): what it changes; the attribute `accept`
- [x] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [x] `error` (`string`, default `''`): what it changes; the attribute `error`, which the component writes back
- [ ] `files` (`File[]`, default `[]`): what it changes
- [x] `hideLabel` (`boolean`, default `false`): what it changes; the attribute `hide-label`
- [x] `hint` (`string`, default `''`): what it changes; the attribute `hint`
- [x] `label` (`string`, default `''`): what it changes; the attribute `label`
- [x] `maxSize` (`number`, default `0`): what it changes; the attribute `max-size`
- [x] `multiple` (`boolean`, default `false`): what it changes; the attribute `multiple`, which the component writes back
- [ ] `name` (`string`, default `''`): what it changes; the attribute `name`, which the component writes back
- [x] `optional` (`boolean`, default `false`): what it changes; the attribute `optional`, which the component writes back
- [ ] `required` (`boolean`, default `false`): what it changes; the attribute `required`, which the component writes back
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`

### `bx-file-upload`: methods

- [ ] `addFiles(incoming: File[]) => Promise<void>`: Adds files, as if the user had chosen or dropped them. A single-file control keeps the newest file.

### `bx-file-upload`: parts

- [x] part `field`: The block around the label, hint, error, drop zone, and file list.
- [ ] part `file`: One chosen file.
- [x] part `input`: The native file input.
- [x] part `limits`: The line that states the accepted types and the size limit.
- [ ] part `list`: The list of chosen files.
- [ ] part `remove`: The Remove button of a file.
- [x] part `zone`: The drop zone.

### `bx-file-upload`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-file-upload__file--error`
- [x] modifier `.bx-file-upload__zone--disabled`
- [ ] modifier `.bx-file-upload__zone--dragging`
- [x] modifier `.bx-file-upload__zone--error`
- [ ] the classes of its parts: `__file`, `__file--error`, `__file-error`, `__file-icon`, `__file-name`, `__file-size`, `__file-text`, `__icon`, `__input`, `__limits`, `__list`, `__prompt`, `__remove`, `__zone`, `__zone--disabled`, `__zone--dragging`, `__zone--error`
