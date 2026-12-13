## When to use

- End a letter with the closing, the signature space, and the sender name, title, and team.
- End a plan or a standard with the approval lines of the people who approve it.

## When not to use

- Approving in an application: use a button and a confirmation dialog.
- The owner and approver facts at the top of a policy: use `document-control-block`.
- A list of authors in a byline: write them as text.

## Content rules

1. The closing of a letter is "Sincerely,".
2. Leave 54 pt (0.75 in) for the signature.
3. Type the name, the title, and the team, each on its own line.
4. A page break never leaves the closing, the signature space, or the name alone on a page.
5. An approval block lists at most 4 signers. Each names a role and a person.
6. Write no title such as "Signed:" in the space.

## Accessibility

- 1.3.2 Meaningful sequence: closing, then name, title, team, then date.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on `color.background.surface` in both modes. The signature line meets 3:1.
- 2.1.1 Keyboard: in a PDF the signature space is a form field that takes keyboard focus and has a name such as "Signature of Priya Raman".
- ARIA pattern: none.

## Related items

- `address-block`: the recipient above the letter body.
- `page-break-rule`: keeps the block on one page.
- `document-control-block`: the owner and approver facts.
- `letter-document`: the layout that places the block.
