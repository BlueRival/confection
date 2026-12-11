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
- [x] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `lead` (`string`, default `''`): what it changes; the attribute `lead`

### `bx-form-page`: methods

- [ ] `focusHeading() => Promise<void>`: Moves focus to the heading. A page that shows a new step calls this, so a screen reader starts at the new heading.

### `bx-form-page`: slots

- [x] the default slot: The fields: `bx-text-input`, `bx-select`, `bx-radio-group`, and the like.
- [x] slot `actions`: The buttons of the form. The first is the submit button, with `type="submit"`.
- [x] slot `aside`: Help beside the form from the wide range, and under it below that: links and contact details.
- [x] slot `errors`: The `bx-error-summary`. It is drawn above the heading.
- [x] slot `nav`: The line above the page: a `bx-breadcrumb`, or a Back button on a step of a longer form.
- [x] slot `progress`: A `bx-progress-bar` between the eyebrow and the heading, for a step of a longer form.
- [x] slot `status`: A message about the last submit, such as a `bx-callout` that says the form was saved.

### `bx-form-page`: parts

- [x] part `actions`: The region of the buttons.
- [x] part `aside`: The help region, a complementary landmark.
- [x] part `aside-title`: The heading of the aside.
- [x] part `base`: The page.
- [x] part `body`: The area that holds the navigation, the column, and the aside.
- [x] part `column`: The form column.
- [x] part `eyebrow`: The line above the heading.
- [x] part `fields`: The region of the fields.
- [x] part `form`: The region that holds the fields and the actions.
- [x] part `heading-group`: The group of the eyebrow, the progress bar, the heading, and the lead.
- [x] part `lead`: The sentence that says why the questions are asked.
- [x] part `nav`: The region of the navigation line.
- [x] part `title`: The heading.

### `bx-form-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-form-page--with-aside`
- [ ] the classes of its parts: `__action`, `__actions`, `__aside`, `__aside-list`, `__aside-title`, `__body`, `__column`, `__fields`, `__form`, `__heading-group`, `__lead`, `__nav`
