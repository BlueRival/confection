## When to use

- Explain how one flow works, such as how traffic from an account network reaches a workload in the landing zone.
- Show one phase in the `phased-plan-sequence`.

## When not to use

- The full architecture with more than 9 nodes: use a `diagram-canvas` and link it from an `appendix-slide`.
- Layers with no flow between them: use `layer-stack-slide`.
- An organization hierarchy: use `diagram-canvas` with `direction="down"`.

## Content rules

1. The title states what the diagram shows: "Account traffic reaches on-premises systems through the shared VPC".
2. Example nodes: "Account users"; "On-premises network" (external boundary); "HA VPN gateway"; "Shared VPC" in the networking project; "Cloud Run service" and "Cloud SQL database" in the account project.
3. Example steps: 1 "Users connect from the account network."; 2 "The VPN tunnel reaches the networking project."; 3 "The shared VPC routes the request."; 4 "The service reads the Cloud SQL database."
4. The step list uses the same words as the node labels.
5. Alt text gives the main finding in 1 sentence. The full description follows the steps in the speaker notes.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, step list in order, diagram description, legend, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.1.1 Non-text content: the diagram has alt text, and the speaker notes carry a text description in the order of the steps.
- 1.4.1 Use of color: connector kinds differ by dash and label. Node kinds differ by shape and label.
- 1.4.11 Non-text contrast: lines and shapes are 3:1 or more against the slide.
- ARIA pattern: none.

## Related items

- `diagram-canvas`: the full diagram.
- `phased-plan-sequence`: the phases as a sequence.
