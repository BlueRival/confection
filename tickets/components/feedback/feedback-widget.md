# feedback-widget

- Kind: component of the group feedback
- Element: `src/components/feedback/feedback-widget`
- Spec file: `src/components/feedback/feedback-widget/feedback-widget.spec.ts`
- Run: `npm run test:elements -- src/components/feedback/feedback-widget/feedback-widget.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-feedback-widget`
- [x] Renders `bx-feedback-widget` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-feedback-widget`: settings

- [ ] `answer` (`string`, default `''`): what it changes; the attribute `answer`, which the component writes back
- [ ] `commentOn` (`string`, default `'no'`): what it changes; the attribute `comment-on`
- [ ] `maxlength` (`number`, default `500`): what it changes; the attribute `maxlength`
- [x] `question` (`string`, default `'Was this page helpful?'`): what it changes; the attribute `question`
- [ ] `state` (`string`, default `'initial'`): what it changes; the attribute `state`, which the component writes back

### `bx-feedback-widget`: events

- [ ] `bx-feedback` (detail `{ helpful: boolean; comment: string; }`): When the user sends feedback. `detail` is `{ helpful: boolean, comment: string }`.

### `bx-feedback-widget`: methods

- [ ] `reset() => Promise<void>`: Returns the widget to its first state, for a new page.

### `bx-feedback-widget`: parts

- [x] part `choice`: The Yes and No buttons.
- [x] part `comment`: The comment field.
- [x] part `container`: The widget box.
- [x] part `question`: The heading that names the group of buttons.
- [x] part `send`: The Send feedback button.
- [ ] part `thanks`: The thank-you message.

### `bx-feedback-widget`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-feedback-widget--sent`
- [ ] the classes of its parts: `__choice`, `__choices`, `__field`, `__follow-up`, `__group`, `__question`, `__status`, `__thanks`, `__thanks-icon`
- [ ] the states it styles by attribute: `aria-pressed`
