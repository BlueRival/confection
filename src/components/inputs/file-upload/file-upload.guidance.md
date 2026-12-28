## When to use

- A request or application needs documents: a signed approval, an architecture review, a spreadsheet of costs.
- The accepted types and the largest size are known, so the control can check them before the form is sent.
- Users attach several files and need to see and remove each one.

## When not to use

- The user imports data into a table or a chart. Use the import pattern of that screen.
- The file is large, such as a video or a data set of many gigabytes. Use a transfer service and link to it.
- The user downloads a file: use `combo-button` or `link`.

## Content rules

1. The label names the attachment: "Supporting documents".
2. The hint says which documents to attach: "Attach the signed approval and the architecture review."
3. The limits line lists the types and the size: "PDF, JPG, or PNG. Up to 10 MB each."
4. The text of the file button comes from the browser, such as "Choose Files". The control does not change it.
5. A file error states the problem and the fix: "This file is 14 MB. The limit is 10 MB." and "This file type is not accepted. Choose a PDF, JPG, or PNG file."
6. The Remove button reads "Remove" and carries the file name in hidden text.
7. The required error states the fix: "Choose at least one file".

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the file input. The hint and error are joined by `aria-describedby`. The chosen files are a list named "Chosen files".
- 2.1.1 Keyboard: the file button and every Remove button work with the keyboard. Dragging is optional.
- 2.5.7 Dragging movements: the file button gives a way to add files with no drag.
- 3.3.1 Error identification and 3.3.3 Error suggestion: each file error states the problem and the fix, starts with "Error:" for screen readers, and shows an icon and a bar, so the state is not color alone.
- 4.1.3 Status messages: the polite status message announces each file that is added or removed.
- 4.1.2 Name, role, value: each Remove button has the name "Remove <file name>". Its visible text "Remove" is part of that name.
- 1.4.11 Non-text contrast: the dashed border meets 3:1 against the surface in both modes.
- 2.4.7 Focus visible: the focus ring meets 3:1.
- ARIA pattern: native `input type="file"`. The zone is a decorated container with no role.

## Related items

- `form-field`: the label, hint, and error structure.
- `button`: the Remove button and the model for the file button.
- `inline-validation-message`: the error messages.
- `form`: checks the answers and lists every problem at the top.
- `progress-bar`: shows an upload in progress, in a screen that sends files before the form submits.
