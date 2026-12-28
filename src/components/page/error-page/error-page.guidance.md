## When to use

- 404: the page address does not exist or no longer exists.
- 500: the server failed while it built the page.
- 503: the service is unavailable for the whole portal, for planned or unplanned reasons.

## When not to use

- A region of a page failed: use `empty-state` with `kind="error"`.
- The user lacks access: use `callout` with the type `restricted`.
- A form field is wrong: use `form`, which shows a message at each field.
- A page loads and shows nothing for a search: use `empty-state` with `kind="no-results"`.

## Content rules

1. The heading states what happened in plain words: "Page not found", "We could not show this page", "The service is unavailable". Never "Oops", "Whoops", or "Something went wrong".
2. 404 text: "The address may be wrong, or the page may have moved. Check the address, or go to the home page."
3. 500 text: "This is a problem on our side. Your data is safe and nothing was changed. Try again in a few minutes." Include the safe-data sentence only when it is true.
4. 503 text: "Example Company Services is not available right now. Check the service status page for updates. The next update time is on that page."
5. The help block names the contact and a way to reach it: "Contact the Example Company support team at support@example.com or 303-555-0142, weekdays 7:00 a.m. to 5:00 p.m. UTC." Use a real number from the team in production.
6. The reference code reads "Reference code 7F3K-92QD at 14:32 UTC".
7. Do not use humor, illustrations of people, or exclamation marks.
8. Do not blame the user. Do not say "You have reached a page that does not exist".

## Accessibility

- 2.4.2 Page titled: the document title states the error.
- 1.3.1 Info and relationships: one `h1`, a `main` landmark, and the frame landmarks.
- 1.3.1 Info and relationships: the title is a real heading. The `heading-level` setting (1 to 6, default 1) gives it the level that fits the page outline, and the help heading is one level below it.
- 2.4.1 Bypass blocks: the skip link works on every error page.
- 3.3.3 Error suggestion: the text and the actions tell the user what to do.
- 1.4.4 Resize text: the page works at 200 percent text size.
- 1.4.10 Reflow: no horizontal scrolling at 320 CSS pixels.
- 4.1.3 Status messages: not used. The page replaces the previous page and the title announces it.
- ARIA pattern: None.

## Related items

- `empty-state`: with `kind="error"`, the version for a region.
- `incident-communication`: the status entry that a 503 links to.
- `app-header`, `app-footer`: the portal frame.
- `button`, `link`: the actions.
