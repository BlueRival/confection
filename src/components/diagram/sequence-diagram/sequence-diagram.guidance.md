## When to use

- Show which system or person sends what to whom, and in which order, such as a sign-in or a payment.
- Agree on the calls between systems before somebody builds them.

## When not to use

- The order of time does not matter, only what is joined to what: use `diagram-canvas`.
- People hand work to each other, with decisions on the way: use `diagram-canvas` with `lanes`.
- Steps in one row: use `process-list` or `stepper`.

## Content rules

1. Write the participants from the one that starts to the one that is asked last. Most messages then go from left to right.
2. Write the messages in the order in which they happen.
3. A message says what is asked or sent, in 1 to 4 words: "Charge the card". A reply says what comes back: "Paid".
4. Make each reply a link with the line `dashed`, from the participant that was asked to the one that asked. The bar that shows a busy participant ends there.
5. Show 2 to 6 participants and at most about 15 messages. Split a longer sequence.
6. Number the messages with `step` when a text beside the diagram speaks of them.

### The data

`data` has the format of `diagram-canvas`: `nodes` are the participants and `links` are the messages. A sequence diagram has no groups.

## Accessibility

- 1.1.1 Non-text content: the participants are text, and each message is one sentence, such as "Customer to Shop, Pay". The label sums the diagram up.
- 1.3.2 Meaningful sequence: a screen reader reads the messages in the order in which they happen.
- 1.4.1 Use of color: a reply is dashed, and a busy participant has a bar. Color never carries it alone.
- 1.4.10 Reflow: the diagram needs two dimensions, so it scrolls sideways in its own area and the page does not.
- 2.1.1 Keyboard: the area takes the focus when it scrolls, so the arrow keys move it.
- ARIA pattern: none.

## Related items

- `diagram-node`: a participant.
- `connector`: a message.
- `diagram-canvas`: how the same systems are joined, from data of the same format.
