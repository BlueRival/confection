# access-explainer-page

- Kind: component of the group page
- Element: `src/components/page/access-explainer-page`
- Spec file: `src/components/page/access-explainer-page/access-explainer-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/access-explainer-page/access-explainer-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-access-explainer-page`, `bx-access-explainer-section`
- [x] Renders `bx-access-explainer-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-access-explainer-page`: settings

- [x] `eyebrow` (`string`, default `''`): what it changes; the attribute `eyebrow`
- [x] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [x] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [x] `reviewed` (`string`, default `''`): what it changes; the attribute `reviewed`
- [x] `showContents` (`boolean`, default `false`): what it changes; the attribute `show-contents`, which the component writes back
- [x] `summary` (`string`, default `''`): what it changes; the attribute `summary`

### `bx-access-explainer-page`: slots

- [ ] the default slot: The sections, as `bx-access-explainer-section` tags.
- [x] slot `actions`: The Request access button.
- [x] slot `breadcrumb`: The trail to the page, a `bx-breadcrumb`.

### `bx-access-explainer-page`: parts

- [x] part `actions`: The row of the button and the review date.
- [x] part `base`: The page. It is a container, so its columns follow the width of the main region.
- [x] part `body`: The area that holds the contents list and the sections.
- [x] part `breadcrumb`: The region of the breadcrumb.
- [x] part `contents`: The column of the "On this page" list.
- [x] part `eyebrow`: The line above the title.
- [x] part `header`: The region of the eyebrow, the title, the summary, and the actions.
- [x] part `reviewed`: The line that gives the date the rules were last reviewed.
- [x] part `section`: One section.
- [x] part `section-title`: The heading of a section.
- [x] part `sections`: The column of the sections.
- [x] part `summary`: The summary of who can get access.
- [x] part `title`: The heading element of the page.

### `bx-access-explainer-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### `bx-access-explainer-section`: settings

- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `wide` (`boolean`, default `false`): what it changes; the attribute `wide`, which the component writes back

### `bx-access-explainer-section`: slots

- [ ] the default slot: The body of the section.

### `bx-access-explainer-section`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [x] modifier `.bx-access-explainer-page__body--single`
- [ ] the classes of its parts: `__actions`, `__body`, `__body--single`, `__contents`, `__header`, `__limits`, `__section`, `__sections`, `__step-action`, `__step-detail`, `__step-meta`, `__steps`, `__summary`, `__system`, `__system-link`, `__systems`, `__text`
