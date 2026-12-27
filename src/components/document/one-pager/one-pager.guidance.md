## When to use

- A fact sheet about a service, such as the Example Company Services portal, handed to an account CTO.
- A brief for a leader, such as the service platform at a glance, October 2026.
- A page for a meeting, a mailing, or a wiki attachment that a reader finishes in 3 minutes.

## When not to use

- A document that needs more than 1 page: use `cover-page`, then `report-section` on `document-page` sheets.
- A letter to one recipient: use `letter-document`.
- An internal note with To, From, and Subject lines: use `memo-document`.
- A numbered rule: use `policy-document`.
- A page set as a newsletter: use `two-column-document`.

## Content rules

1. The `title` names the topic: "Example Company Services portal". It has at most 10 words and no final period.
2. The `lead` is at most 40 words: "The Example Company Services portal is the single place where account staff request Service projects, track approvals, and see their monthly cost."
3. Each key fact has a label, a value, and a period: "Accounts on the platform, 4", "Service projects, 212", "Quarterly spend, $1,284,600".
4. The body holds at most 250 words. Each section holds at most 90 words.
5. Section headings are questions or plain nouns: "Who can use the portal", "How to request a project".
6. A section with steps uses a numbered list of at most 5 steps. Each step names the exact button or link.
7. The `contacts` block names a team and a shared mailbox, never one person only: "Example Company support team, support@example.com".
8. The `footer line` reads "Internal | Example Company-CS-FS-001 | Updated October 30, 2026".
9. Do not use a photograph, an illustration, or a decorative icon.

## Accessibility

- 1.1.1 Non-text content: the logo has alt text. The band is decorative.
- 1.3.1 Info and relationships: the title is the level 1 heading, section headings are level 2, and the `key facts` are a table or a list with labels.
- 1.3.2 Meaningful sequence: reading order is the title, lead, key facts, sections, contacts.
- 1.4.3 Contrast (minimum): all text meets 4.5:1. The 9.75 pt caption is the smallest text on the page.
- 1.4.4 Resize text: the PDF uses real text.
- 2.4.2 Page titled: the document title property equals the `title`.
- 3.1.1 Language of page: the document language is `en-US`.
- ARIA pattern: None.

## Related items

- `document-page`, `stat-block`: the key facts. The `figures` part belongs to `document-page`.
- `divider`: its brand look is the band.
- `cover-page`, `report-section`: the parts of a longer document.
- `site-identifier`: the text identifier when no lockup is supplied.
- `callout`: used inside a section for one important note.
