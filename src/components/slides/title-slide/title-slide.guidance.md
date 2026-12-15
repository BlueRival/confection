## When to use

- Open every deck, as slide 1. A deck has exactly 1 title slide.
- Open a briefing to the company CTO, an account steering committee, or a working group.

## When not to use

- The last slide of a deck: use `closing-slide`.
- A report cover: use `document-title-block`.

## Content rules

1. The title names the subject and the organization it concerns: "Service adoption at the Example Company". It has no final period.
2. The subtitle says what the deck covers and what it asks for: "The greenfield landing zone, the accounts that moved in 2026, and the decisions needed for 2027."
3. The eyebrow names the audience or the kind of briefing: "company CTO briefing". It is 1 to 4 words.
4. The meta line reads "Riley Morgan, Example Company support team | November 12, 2026". It uses a vertical bar and spaces between the presenter and the date.
5. The status tag uses one word from the status list. A final deck still shows "Final".
6. The title slide never contains a slogan, a tagline, or a picture of people.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is logo, status tag, eyebrow, title, subtitle, meta line.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.1.1 Non-text content: the logo has alt text "Example Company" or the account name. The band is decorative.
- 1.4.1 Use of color: the status tag uses no color to carry its state. The word carries it.
- ARIA pattern: none.

## Related items

- `closing-slide`: ends the deck.
- `brand-band`, `status-pill`, `slide-title`: the parts.
