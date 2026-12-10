# copy-to-clipboard

- Kind: component of the group actions
- Element: `src/components/actions/copy-to-clipboard`
- Spec file: `src/components/actions/copy-to-clipboard/copy-to-clipboard.spec.ts`
- Run: `npm run test:elements -- src/components/actions/copy-to-clipboard/copy-to-clipboard.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-copy-to-clipboard`
- [x] Renders `bx-copy-to-clipboard` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-copy-to-clipboard`: settings

- [ ] `disabled` (`boolean`, default `false`): what it changes; the attribute `disabled`, which the component writes back
- [ ] `duration` (`number`, default `2000`): what it changes; the attribute `duration`
- [ ] `iconOnly` (`boolean`, default `false`): what it changes; the attribute `icon-only`, which the component writes back
- [ ] `inline` (`boolean`, default `false`): what it changes; the attribute `inline`, which the component writes back
- [ ] `label` (`string`, default `'Copy'`): what it changes; the attribute `label`
- [ ] `size` (`string`, default `'md'`): what it changes; the attribute `size`, which the component writes back
- [ ] `state` (`string`, default `'idle'`): what it changes; the attribute `state`, which the component writes back
- [ ] `target` (`string`, default `''`): what it changes; the attribute `target`
- [ ] `value` (`string`, default `''`): what it changes; the attribute `value`
- [ ] `variant` (`string`, default `'secondary'`): what it changes; the attribute `variant`, which the component writes back

### `bx-copy-to-clipboard`: events

- [ ] `bx-copy` (detail `{ value: string; }`): After the text reaches the clipboard. `detail.value` is the copied text.
- [ ] `bx-copy-error` (detail `{ value: string; }`): When the copy fails. `detail.value` is the text that was not copied.

### `bx-copy-to-clipboard`: methods

- [ ] `copy() => Promise<void>`: Copies the text now, as a click on the button does, and shows the result. Does nothing while disabled.

### `bx-copy-to-clipboard`: slots

- [ ] the default slot: The text to copy when `value` and `target` are not set. In the `inline` form, the text shown beside the button, which can differ from `value`.

### `bx-copy-to-clipboard`: parts

- [ ] part `button`: The native button.
- [ ] part `container`: The wrapper around the value and the button.
- [ ] part `value`: The text beside the button, in the `inline` form.

### `bx-copy-to-clipboard`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-copy-to-clipboard--inline`
- [ ] modifier `.bx-copy-to-clipboard--lg`
- [ ] modifier `.bx-copy-to-clipboard--sm`
- [ ] modifier `.bx-copy-to-clipboard__button--copied`
- [ ] modifier `.bx-copy-to-clipboard__button--failed`
- [ ] the classes of its parts: `__button`, `__button--copied`, `__button--failed`, `__value`
