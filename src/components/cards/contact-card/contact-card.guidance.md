## When to use

- Tell the reader whom to contact for help with a service.
- List the owning team or the account liaison for a workload.

## When not to use

- The page needs one email link in a sentence: use `link`.
- The contact is a form: use a form layout.
- The person needs a photo and a biography: this item has no photo part.

## Content rules

1. Use the name of a team or a role as the title, such as "support team" or "Account cloud liaison". Use a personal name only when the person has agreed and the page has an owner who keeps it current.
2. Use a team mailbox or a group address. Never use a personal address for a team.
3. Write a phone number as 303-555-0142, with the area code.
4. State the hours with the days and the time zone: "Monday to Friday, 8:00 a.m. to 5:00 p.m. UTC".
5. Each link has hidden text that names the kind, such as "Email: " before the address.

## Accessibility

- 1.3.1 Info and relationships: the title is a real heading element. The `heading-level` setting (1 to 6, default 3) gives it the level that fits the page outline.
- 2.4.4 Link purpose: each link text is the address or the number, and hidden text names the kind.
- 1.4.1 Use of color: links are underlined, and each method has an icon.
- 2.5.8 Target size (minimum): each link is at least 24 px tall.
- 1.4.10 Reflow: long addresses wrap, so nothing scrolls sideways at 320 CSS pixels.
- ARIA pattern: none.

## Related items

- `card`: the shell and parts.
- `link-card`, `summary-card`, `status-card`: cards with a fixed content structure.
- `icon`: the mail, phone, and person icons.
