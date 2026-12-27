## When to use

Use it on every page of a service where a visitor could be harmed if someone saw the page on their screen:

- Domestic violence and abuse services.
- Child welfare and child abuse reporting.
- Victim services and victim compensation.
- Sexual assault resources.
- Any service where a visitor tells a person who controls their device or home what they browse.

The service owner decides. When there is doubt, include it. The component is required on these services, on every page of the service, including the confirmation and error pages.

## When not to use

- A page whose content would not harm the visitor if seen, such as a price list or a plan renewal form.
- As a replacement for a Cancel or Back link. Exit this page leaves the site. It does not go back one step.
- On a page that has unsaved input that matters more than the risk, unless the service owner has decided that safety comes first. The control does not ask for confirmation.

## Content rules

1. The label is "Exit this page". Do not rename it.
2. The hint is "Press Shift 3 times". Do not rename it.
3. Set `href` to a neutral page that a visitor can explain, with no link to the service.
4. Put the component on every page of the service, in the same place.
5. Write the history note in plain language, with numbered steps for each browser.

## Accessibility

- 2.1.1 Keyboard: the link works with Tab and Enter, and the Shift shortcut works from anywhere on the page.
- 2.1.4 Character key shortcuts: the shortcut uses a modifier key pressed 3 times, and any other key resets it. The hint names the shortcut on screen.
- 4.1.3 Status messages: "Shift", "Shift, Shift", and "Exiting" are announced through a polite status region.
- 2.4.7 Focus visible: the focus ring is inside the bar edge so it is not clipped at the top of the viewport.
- 1.4.3 Contrast (minimum): the label and hint meet 4.5:1 on the primary action surface in both modes.
- 2.5.8 Target size (minimum): the link is at least 44 px tall.
- 2.4.1 Bypass blocks: place the component right after the skip link, so the skip link stays the first Tab stop.

## Related items

- `link` with `variant="skip"`: the first link for keyboard users.
- `print-this-page`: another control for content pages.
- `alert-banner`: a message for a whole page.
- `link`: a plain link.
