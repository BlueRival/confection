## When to use

- The user creates or changes a password, and the application refuses a password that does not meet its rules.
- The rules can be checked in the browser: a length, or a kind of character that must be there.

## When not to use

- The user signs in with a password that already exists. Use `password-input` alone.
- There is one rule and it is short. State it in the hint of the `password-input`.
- The page wants to say how strong a password is. This item says which rules are met. It does not estimate how long a password takes to crack.
- The rule needs a server, such as "not in a list of stolen passwords". Show the result as the error of the field.

## Content rules

1. Show every rule that the application enforces and no others. A password that meets every rule shown must be accepted.
2. Write each rule so that it completes the heading: "Your password must have:" and then "At least 12 characters", "A number".
3. Prefer one rule about length to several rules about kinds of characters. A long phrase is easier to remember and harder to guess.
4. Do not repeat the rules in the hint of the field.
5. When the user submits a password that does not meet the rules, the error of the field says what to fix: "Enter a password that is at least 12 characters".
6. Check the rules again on the server. This item shows them and does not stop the form.

## Accessibility

- 1.3.1 Info and relationships: the rules are a list that is named by its heading.
- 1.4.1 Use of color: a met rule has a check mark and an unmet rule has an empty ring. A screen reader hears "met" or "not met yet" after each rule.
- 3.3.2 Labels or instructions: the rules are on the page before the user types.
- 4.1.3 Status messages: a polite message says how many rules are met after a pause in typing, not on each key press. It never says the password.
- ARIA pattern: a live region (`aria-live="polite"`) in a hidden paragraph.

## Related items

- `password-input`: the field that this item reads.
- `character-count`: the characters left in a field with a limit.
- `inline-validation-message`: the error of one field.
