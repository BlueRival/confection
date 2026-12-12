## When to use

- Ask for a security code that was sent by text message, email, or phone call, or that an authenticator app shows.
- Ask for one of the backup codes a person saved, with `characters="letters-and-digits"`.

## When not to use

- The secret is one the person chose and uses again: use `password-input`.
- The answer is an identifier with a known length, such as a ZIP code or an account number: use `text-input` with a width.
- The length of the code can vary: use `text-input`.

## Content rules

1. The label names the code in sentence case with no colon: "Security code".
2. The hint says where the code is and how long it is: "Enter the 6 digits we sent to the phone number ending in 42."
3. The error says what is wrong and what to do: "This code has expired. Ask for a new code."
4. Put a way to get a new code beside the field: "Send a new code".
5. When the page continues by itself after the last character, say so in the hint.

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`.
- 1.3.5 Identify input purpose: the input has `autocomplete="one-time-code"`, so a phone offers the code from the message.
- 3.3.8 Accessible authentication: the code can be pasted whole, with or without spaces and hyphens.
- 4.1.2 Name, role, value: it is one native text input. The boxes are drawing only and are hidden from screen readers.
- 2.1.1 Keyboard: the arrow keys, Backspace, and selection work as in every text field.
- 3.2.2 On input: the element moves the focus nowhere. A page that continues on `bx-complete` states that in the hint.
- 2.5.8 Target size: the field is 48 px tall.

## Related items

- `password-input`: a secret the person uses again.
- `text-input`: an identifier or a code whose length varies.
- `form-field`: the label, hint, and error structure.
