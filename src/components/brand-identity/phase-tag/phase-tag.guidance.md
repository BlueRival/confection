## When to use

- Mark a service that is being built and tested with real users: alpha, beta, or pilot.
- Mark a page in a portal that is under change, beside a request for feedback.

## When not to use

- A live service: show no tag. A finished service needs no label.
- The health of a running system: use `status-pill`.
- A category such as an account or a service: use `tag`.
- A count or a short state: use `badge`.
- A notice about a planned change or an outage: use `alert-banner`.

## Content rules

1. The word is "Alpha", "Beta", or "Pilot". The style displays it in uppercase, so the source text keeps its normal capitalization.
2. The sentence beside the tag says what the phase means for the user: "This is a new service. Your feedback will help us improve it."
3. The feedback link names its destination: "Send feedback about this service".
4. Remove the tag when the service goes live.

## Accessibility

- 1.4.1 Use of color: the word names the phase. The color is not the only cue.
- 1.4.3 Contrast (minimum): each text and surface pair meets 4.5:1 in both modes.
- 1.3.1 Info and relationships: the tag is text in the page order, before the sentence it introduces.
- ARIA pattern: none. The tag is not focusable.

## Related items

- `tag`: a category label.
- `status-pill`: the health of a running system.
- `badge`: a count or a short state.
- `cluster`: lays out a phase banner.
