## When to use

- The first page of a service that needs a signed-in user.
- The signed-out page that follows sign-out or the end of a session.
- The page a user sees after a request to a protected page.

## When not to use

- A page with a form that collects data after sign-in: use `form-page`.
- A page that confirms a submission: use `confirmation-page`.
- A page for an error such as 403 or 404: use `error-page`.
- A page with a username and password field: the company identity provider owns that page.

## Content rules

1. The heading is "Sign in to" followed by the service name.
2. The intro is 1 or 2 sentences that state who can sign in.
3. The help links are "Trouble signing in", "Contact the support team", and "Accessibility statement".
4. The signed-out heading is "You are signed out", and the page states what to do next.

## Accessibility

- 1.3.1 Info and relationships: the page has the banner, `main`, and `contentinfo` landmarks and 1 `h1`.
- 1.3.1 Info and relationships: the title is a real heading. The `heading-level` setting (1 to 6, default 1) gives it the level that fits the page outline.
- 2.4.1 Bypass blocks: the skip link is the first focusable element.
- 2.4.2 Page titled: the title names the page.
- 3.3.8 Accessible authentication (minimum): the page offers one sign-in button that goes to the identity provider. The user remembers or types nothing.
- 1.4.3 Contrast (minimum): the card text on the card surface meets 4.5:1 in both themes.
- ARIA pattern: None.

## Related items

- `app-header`, `app-footer`, `card`, `button`: the parts.
- `form-page`, `confirmation-page`: other pages of a service.
- `error-page`: the page for a failure.
