## When to use

- Sign in to an application that keeps its own accounts.
- Create or change a password.
- Ask for a secret that the user types and that must not stay on screen, such as a one-time passcode.

## When not to use

- The answer is not secret: use `text-input`.
- The application signs in through company single sign-on. Send the user to the identity provider and do not ask for a password in the application.
- The password has several rules, and the user must see which ones are met: put this item inside `password-strength`.

## Content rules

1. The label is "Password", "Current password", or "New password".
2. The hint states every rule before the user types: "Use at least 12 characters. A phrase of 4 or more words works well."
3. The error states the problem and the fix: "Enter a password that is at least 12 characters".
4. Do not say which of the user name or the password was wrong on a sign-in. Say "The user name or password is not correct".
5. The toggle text is "Show" and "Hide". Do not use an icon alone.

## Accessibility

- 1.3.1 Info and relationships: the label is a `label` for the input. The hint and error are joined by `aria-describedby`.
- 1.3.5 Identify input purpose: `autocomplete` is `current-password` or `new-password`, so password managers recognize the field.
- 3.3.8 Accessible authentication (minimum): the field accepts paste and autofill, and does not require the user to remember or transcribe a value beyond the password.
- 4.1.2 Name, role, value: the toggle has the name "Show password" or "Hide password". Its visible text "Show" or "Hide" is part of that name.
- 4.1.3 Status messages: the polite status message announces the new state.
- 3.3.1 Error identification and 3.3.3 Error suggestion: the error starts with "Error:" for screen readers and sets `aria-invalid="true"`.
- 2.4.7 Focus visible: the focus ring meets 3:1 on the input and the toggle.
- ARIA pattern: native `input` and `button`. The toggle sets `aria-controls` to the input. It does not use `aria-pressed`, because its text changes.

## Related items

- `text-input`: the field that this item is based on.
- `password-strength`: the rules of a new password, each marked when it is met.
- `form-field`: the label, hint, and error structure.
- `button`: the toggle.
- `form`: checks the answers and lists every problem at the top.
