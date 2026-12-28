## When to use

- Ask for an answer that is a sentence or longer: a business justification, a description of a problem, a comment.
- Set a limit with `maxlength` and show the count with `character-count="always"` when a system downstream accepts only so many characters, such as a ticket field or a form field in a records system.

## When not to use

- The answer fits on one line: use `text-input`.
- The answer is one of a known set of options: use `radio-group` or `select`.
- The text needs bold, links, or lists: use a rich text editor. This system does not provide one.

## Content rules

1. The label names the answer in sentence case with no colon: "Business justification".
2. The hint says what a good answer contains: "Say what the access is for and who approved it."
3. Tell users not to enter personal data when the answer is stored where many people can read it.
4. The error states the problem and the fix: "Enter at least 20 characters so the approver can decide".
5. Set `maxlength` only for a real limit. Do not set it to discourage long answers. The usual `over-limit="warn"` lets people paste a long text and shorten it. Use `over-limit="stop"` only for a text that nobody shortens by hand: it cuts off the end, and the field says how many characters are gone.
6. Do not use placeholder text for instructions or examples. It disappears when the user types.
7. Mark the fields that are optional with "(optional)". Do not mark required fields with an asterisk.

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the textarea. The hint and error are joined by `aria-describedby`.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error states the problem and the fix, starts with "Error:" for screen readers, and sets `aria-invalid="true"`.
- 3.3.2 Labels or instructions: every textarea has a visible label, except where the context names it.
- 4.1.3 Status messages: the remaining count is announced through a polite live region at 20 characters or fewer, after a pause in typing. What was cut off is announced at once.
- 1.4.11 Non-text contrast: the border meets 3:1 against the control and the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- 1.4.4 Resize text: the box keeps its lines when text is enlarged to 200 percent.
- ARIA pattern: native `textarea`. No ARIA role is added.

## Related items

- `form-field`: the label, hint, and error structure.
- `inline-validation-message`: the error message.
- `form`: checks the answers and lists every problem at the top.
- `text-input`: a one-line answer.
