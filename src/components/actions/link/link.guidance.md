## When to use

- Send the user to another page, a section of the current page, a file, or an external site.
- Refer to a related page inside a sentence or paragraph.
- Let a keyboard user go past the header and the menu: set `variant="skip"` on the first link of a page that has a header or a menu before its content. `app-shell` and the page layouts with a header bring this link themselves.
- Cite a `section` of the page by its number: set `section-text="number"`. The number follows when sections move. With `both` and no text of its own, the link says the number and the heading.
- Offer a low-emphasis way forward at the end of a card or section, such as "View all findings".
- Lead back to the parent page, above the heading of a page: set `arrow="start"` and `variant="standalone"`, and write "Back to" and the name of that page.

## When not to use

- The action changes data or starts a task on the current page: use `button`.
- The action is a call to action that starts a task, such as "Request a project": use `button` with `href`.
- The link is one of a set of page-level destinations: use `breadcrumb`, `tabs`, or a navigation component.
- The link sits in a list of pages of results: use `pagination`.

## Content rules

1. The link text names the destination or the result: "Security findings", "Download the audit report".
2. Do not use "Click here", "Read more", or "Link". The text makes sense out of context.
3. Do not use a full URL as link text unless the URL is the content.
4. Use sentence case and no final period inside the link text.
5. Name the file type and size for a download: "Audit report (PDF, 2.4 MB)".
6. A link to another domain always opens in a new tab: give it the `external` attribute. A link to another domain never opens in the same tab.
7. A link within the company opens in the same tab. It opens a new tab only for a specific reason, such as a file or a full-size picture the user keeps beside the page, and then it carries the hidden text "(opens in a new tab)".

8. The text of a skip link is "Skip to main content", which it has by itself. Add a second skip link only for a long block of controls that users reach often, and name that block: "Skip to search".

## Accessibility

- 1.4.1 Use of color: the default, on brand, and subtle variants are underlined. The standalone variant is semibold and gains its underline on hover and focus; it stands alone on its own line, so color is not its only cue.
- 1.4.3 Contrast (minimum): every variant meets 4.5:1 against the surface it is used on, in both modes.
- 2.4.1 Bypass blocks: a skip link takes the keyboard user past the blocks that every page repeats. It is hidden until it has the focus.
- 2.4.4 Link purpose (in context): the link text names the destination.
- 2.4.7 Focus visible: the focus ring meets 3:1 against the surface.
- 2.5.8 Target size (minimum): an inline link is exempt as part of a sentence. A standalone link is at least 24 px tall, the height of one line of body text.
- 4.1.2 Name, role, value: the native `a` inside the tag gives the role. The hidden text becomes part of the name. The tag passes focus to the `a`, so `focus()` on the tag focuses the link.
- ARIA pattern: none. The native `a` is used.

## Related items

- `button`: starts an action.
- `section`: the numbered part of a page that a link can cite.
- `breadcrumb`, `tabs`, `pagination`: navigation between pages and views.
- `icon`: the icons used for the arrow and the external-site mark.
- `visually-hidden-text`: the hidden "(opens in a new tab)" text.
