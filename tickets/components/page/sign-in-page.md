# sign-in-page

- Kind: component of the group page
- Element: `src/components/page/sign-in-page`
- Spec file: `src/components/page/sign-in-page/sign-in-page.spec.ts`
- Run: `npm run test:elements -- src/components/page/sign-in-page/sign-in-page.spec.ts`
- Status: open

A box is checked when the spec file holds a test of that line and the test passes. A line that turns out not to apply is removed, with the reason
in the commit.

## Tests written

- [x] Defines its tags: `bx-sign-in-page`
- [x] Renders `bx-sign-in-page` with its defaults
- [x] Its stylesheets read only custom properties that exist

## Tests to write

### `bx-sign-in-page`: settings

- [ ] `buttonLabel` (`string`, default `'Sign in'`): what it changes; the attribute `button-label`
- [ ] `heading` (`string`, default `''`): what it changes; the attribute `heading`
- [ ] `headingLevel` (`number`, default `1`): what it changes; the attribute `heading-level`, which the component writes back
- [ ] `help` (`SignInHelpLink[]`, default `[]`): what it changes
- [ ] `redirecting` (`boolean`, default `false`): what it changes; the attribute `redirecting`, which the component writes back
- [ ] `redirectingText` (`string`, default `'Taking you to the sign-in service'`): what it changes; the attribute `redirecting-text`
- [ ] `skipLabel` (`string`, default `'Skip to main content'`): what it changes; the attribute `skip-label`

### `bx-sign-in-page`: events

- [ ] `bx-sign-in` (detail `void`): The user selected the sign-in button. The page that holds this tag sets `redirecting` while the browser goes to the identity provider.

### `bx-sign-in-page`: slots

- [ ] the default slot: The intro: who can sign in and why.
- [ ] slot `banner`: A banner along the top edge.
- [ ] slot `footer`: The app footer, a `bx-app-footer`.
- [ ] slot `header`: The app header, a `bx-app-header` with no navigation, search, or actions. The skip link is drawn when it has content.
- [ ] slot `note`: A short note under the intro, such as the advice for a shared computer.
- [ ] slot `notice`: A callout above the title: `bx-callout` for a session that ended, `bx-error-callout` for an error.

### `bx-sign-in-page`: parts

- [ ] part `art`: The circle that holds the lock icon.
- [ ] part `base`: The page.
- [ ] part `button`: The sign-in button.
- [ ] part `card`: The card.
- [ ] part `heading-group`: The region that holds the art, the title, the intro, and the note.
- [ ] part `help`: The list of help links.
- [ ] part `intro`: The intro.
- [ ] part `main`: The main landmark with the brand canvas.
- [ ] part `note`: The note.
- [ ] part `skip-link`: The link that moves focus to the main region.
- [ ] part `status`: The visually hidden status text that is announced while the page redirects.
- [ ] part `title`: The heading element.

### `bx-sign-in-page`: for every reader

- [ ] The roles, names, and states that assistive technology reads
- [ ] Use by keyboard: what takes focus, and what each key does

### Stylesheet

- [ ] the classes of its parts: `__art`, `__card`, `__heading-group`, `__help`, `__icon`, `__intro`, `__main`, `__note`, `__title`
