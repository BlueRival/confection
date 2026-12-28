## When to use

- Show the recipient of a letter in the position of the window of a #10 double-window envelope.
- Show the sender address in a letterhead or the contact address of an office in a footer.

## When not to use

- Entering an address in a form: use `address-entry`.
- A phone number or email address alone: write it as text.
- Facts about a record, such as an owner and a date: use `key-value-list`.

## Content rules

1. A recipient address has at most 4 lines: name and title, organization, street address, and city and ZIP.
2. Use the two-letter state code and the ZIP code: "New York, NY 10001".
3. Write the title before the organization: "Ms. Priya Raman, Director" then "Harbor Supply Company".
4. Write no punctuation at the end of a line.
5. The window variant is the same text, placed so that it shows through the window of the envelope when the letter is folded in thirds.

## Accessibility

- 1.3.1 Info and relationships: the block is an `address` element. The `address` element names contact information for the nearest article or the body.
- 1.4.3 Contrast (minimum): `color.text.secondary` at 9.75 pt meets 4.5:1 on `color.background.surface` in both modes.
- 1.4.4 Resize text: lines wrap at 200 percent text and do not overflow.
- ARIA pattern: none.

## Related items

- `letterhead`: uses the compact variant for the sender.
- `address-entry`: the form that collects an address.
- `signature-block`: the sender name at the end of a letter.
- `letter-document`: places the window variant.
