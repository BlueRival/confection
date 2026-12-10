# form-page

- Kind: component of the group page
- Element: `src/components/page/form-page`
- Spec file: `src/components/page/form-page/form-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/form-page/form-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-form-page`
- [x] Renders `bx-form-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-form-page`: settings

- [ ] `asideHeading` (`string`, default `'Get help'`): what it changes; the attribute `aside-heading`
- [ ] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `lead` (`string`, default `''`): what it changes; the attribute `lead`

### `bx-form-page`: methods

- [ ] `focusHeading() => Promise<void>`: Moves focus to the heading. A page that shows a new step calls this, so a screen reader starts at the new heading.

### `bx-form-page`: slots

- [ ] the default slot: The fields: `bx-text-input`, `bx-select`, `bx-radio-group`, and the like.
- [ ] slot `actions`: The buttons of the form. The first is the submit button, with `type="submit"`.
- [ ] slot `aside`: Help beside the form from the wide range, and under it below that: links and contact details.
- [ ] slot `errors`: The `bx-error-summary`. It is drawn above the heading.
- [ ] slot `nav`: The line above the page: a `bx-breadcrumb`, or a Back button on a step of a longer form.
- [ ] slot `progress`: A `bx-progress-bar` between the eyebrow and the heading, for a step of a longer form.
- [ ] slot `status`: A message about the last submit, such as a `bx-callout` that says the form was saved.

### `bx-form-page`: parts

- [ ] part `actions`: The region of the buttons.
- [ ] part `aside`: The help region, a complementary landmark.
- [ ] part `aside-title`: The heading of the aside.
- [ ] part `base`: The page.
- [ ] part `body`: The area that holds the navigation, the column, and the aside.
- [ ] part `column`: The form column.
- [ ] part `eyebrow`: The line above the heading.
- [ ] part `fields`: The region of the fields.
- [ ] part `form`: The region that holds the fields and the actions.
- [ ] part `heading-group`: The group of the eyebrow, the progress bar, the heading, and the lead.
- [ ] part `lead`: The sentence that says why the questions are asked.
- [ ] part `nav`: The region of the navigation line.
- [ ] part `title`: The heading.

### `bx-form-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] modifier `.bx-form-page--with-aside`
- [ ] the classes of its parts: `__action`, `__actions`, `__aside`, `__aside-list`, `__aside-title`, `__body`, `__column`, `__fields`, `__form`, `__heading-group`, `__lead`, `__nav`
