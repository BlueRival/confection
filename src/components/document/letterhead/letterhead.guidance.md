## When to use

- Open the first page of a letter from a team at Example Company or from a customer account.
- Place the supplied logo of the sender at the left and the sender address at the right.

## When not to use

- The title area of a report: use `document-title-block`.
- Pages 2 and later of a letter: use `running-header-and-footer` for the continuation header.
- The header of a web page: use `page-header-block`.
- A memo: the memo layout places its own logo row.

## Content rules

1. The logo is the lockup of the account, placed from the file that the Example Company design team supplies. The mark in the lockup is at least 0.25 in (18 pt) tall.
2. The sender block has the sender name, the street address, the city and ZIP, the phone number, and the web address, in at most 4 lines.
3. The sender name is the full name of the sender, such as "Example Company".
4. A letter has no brand band. The logo is the identity of the page.
5. Page 2 and later pages carry a continuation header with the recipient, the date, and the page number.

## Accessibility

- 1.1.1 Non-text content: the `img` in the slot has alternative text with the name of the sender. A logo repeated in the sender block is decoration with empty alternative text.
- 1.3.2 Meaningful sequence: the reading order is the logo, then the sender block, then the letter.
- 1.4.3 Contrast (minimum): `color.text.secondary` at 9.75 pt meets 4.5:1 on `color.background.surface` in both modes.
- ARIA pattern: none.

## Related items

- `address-block`: the compact variant sets the sender block.
- `running-header-and-footer`: the continuation header of pages 2 and later.
- `site-identifier`: the identification line used on web pages.
- `letter-document`: the layout that places the letterhead.
