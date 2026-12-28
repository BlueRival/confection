## When to use

- End a letter with the closing, the signature and the name of the sender.
- End a contract, a plan or a standard with the people who sign or approve it: on paper, with a typed name, or online.
- Show who has approved a document online and who has not yet.

## When not to use

- The act of approving in an application: use `button` and `confirmation-dialog`, and show the result here.
- The state of each step of an approval: use `approval-flow`.
- The owner and approver facts at the top of a policy: use `document-control-block`.
- A list of authors: write them as text.

## Content rules

1. Set `signing` for the whole block: `hand` for paper, `typed` for a name written by its owner, `online` for an approval in an application.
2. Set `date` on a signer only when that person has signed. The application records who signed and when: this block shows it and proves nothing.
3. Use `lines` on paper that people sign with a pen, so that the place for the signature and the date is clear. A letter needs none.
4. A letter closes with "Sincerely,". An approval may open with "Approved by".
5. Give each signer a name and a job title. Add the organization when the people come from more than one.
6. List at most 4 signers. Order them by the order in which they sign.
7. Give a picture of a signature the text "Signature of" and the name.

## Accessibility

- 1.3.1 Info and relationships: the signers are a list. Each entry holds the signature, the name, the job, the organization and the date, in this order.
- 1.4.1 Use of color: an approval has an icon and words, not only a color.
- 1.4.3 Contrast (minimum): all text meets 4.5:1 on `color.background.surface` in both modes. The line meets 3:1.
- A typed signature repeats the name, so a screen reader hears the name once and then the date.
- ARIA pattern: none.

## Related items

- `address-block`: the recipient above the letter.
- `page-break-rule`: keeps other blocks on one page. This block does it by itself.
- `document-control-block`: the owner and approver facts.
- `approval-flow`: the steps of an approval.
