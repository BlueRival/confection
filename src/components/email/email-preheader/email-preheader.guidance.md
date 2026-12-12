## When to use

- The first element in the body of every email built from the email layouts.
- To add one fact the subject lacks, so the recipient decides whether to open the message.

## When not to use

- Text the reader must see in the opened message: use the lead of the layout.
- A repeat of the subject: write a new fact instead.

## Content rules

1. The text is 40 to 90 characters of ASCII. Put the fact that matters in the first 40 characters.
2. The text adds one fact that the subject lacks and does not repeat the subject.
3. Write a complete sentence. End it with a period.
4. Write the subject, the preheader, and the title together. The title restates the subject. The preheader adds one fact.
5. Never put a link, a name of a person, or restricted data in the preheader.

## Accessibility

- 1.3.1 Info and relationships: the text is hidden from the opened message and is read only by the inbox. A screen reader in the inbox reads it after the subject.
- 1.4.3 Contrast (minimum): not applicable to hidden text. The revealed review view meets 4.5:1.
- 3.1.1 Language of page: the `lang` on the `html` element covers the text.
- ARIA pattern: none. Do not add `aria-hidden`, because the inbox needs the text.

## Related items

- `single-column-email`, `announcement-email`, `alert-email`, `digest-email`: the layouts that begin with it.
- `email-header-band`: the first visible element after it.
