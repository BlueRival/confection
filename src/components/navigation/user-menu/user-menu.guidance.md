## When to use

- An application with sign-in shows who is signed in and offers "Settings" and "Sign out" in the app header.
- The person belongs to an account and the page needs to say which one.

## When not to use

- The site is public and has no sign-in: show a "Sign in" link.
- The menu holds actions on page content: use `dropdown-menu`.
- The menu holds site navigation: use `dropdown-menu` with the menu icon.
- The page needs a profile page with many details: link to a profile page from an item.

## Content rules

1. The name is the full name of the person: "Dana Ortiz".
2. The account is the full name of the account: "Harbor Supply Company".
3. Items are "Settings" and "Sign out". An application adds at most 3 more, each a verb or a page name.
4. The accessible name of the trigger is the name followed by ", account menu".

## Accessibility

- 1.4.3 Contrast (minimum): text meets 4.5:1 in every state in both modes. Initials on the avatar meet 4.5:1.
- 1.4.1 Use of color: the avatar carries initials, and the name is text.
- 2.1.1 Keyboard: every item works from the keyboard.
- 2.4.3 Focus order: focus moves into the menu on open and back to the trigger on Escape and on choosing an item.
- 2.5.3 Label in name: the accessible name contains the visible name.
- 2.5.8 Target size (minimum): the trigger and every item are at least 40 px tall.
- 4.1.2 Name, role, value: the trigger sets `aria-haspopup="menu"`, `aria-expanded`, and `aria-controls`. The menu is named by the trigger.
- ARIA pattern: Menu Button (WAI-ARIA Authoring Practices).

## Related items

- `dropdown-menu`: the menu it builds on.
- `app-header`: the header that holds it, at the end edge.
