## When to use

- Present a migration of an account workload in phases, such as moving Harbor Supply Company storefront system into the landing zone.
- Show how a platform grows layer by layer over a year.

## When not to use

- A single end state with no phases: use the example "Architecture slide".
- Milestones only: use `timeline-slide`.

## Content rules

1. Every phase slide has the eyebrow "Phase 2 of 3" and a 1 line title that states what the phase adds: "Phase 2 replicates the storefront database to Cloud SQL".
2. A part keeps its position, size, and label on every phase slide. A part that moves or is renamed between phases is a different part. Every phase slide lays out every part of the plan: a part added in a later phase keeps its space and is not shown, and a New or Retired tag does not change the size of its part.
3. The legend on every phase slide lists "New in this phase" and "Reused from earlier phases". The legend lists "Retired" only when a part is retired.
4. Example phases for the storefront system: Phase 1 "Foundation, January to March 2027" (project, shared VPC attachment, VPN reachability); Phase 2 "Data, April to June 2027" (database replication to Cloud SQL); Phase 3 "Cutover, July to September 2027" (Cloud Run service serves traffic; on-premises application retired).
5. The final phase slide shows the end state. No part is tagged New on the plan summary.

## Accessibility

- 2.4.2 Page titled: every slide in the sequence has its own unique title.
- 1.3.2 Meaningful sequence: the slide order is the reading order, and a screen reader user reaches the slides in that order.
- 2.4.6 Headings and labels: the titles state the message of each slide, so the titles read in order as a summary of the sequence.
- 1.4.1 Use of color: New and Retired are marked by a tag with a word and by border style.
- 1.1.1 Non-text content: each diagram has alt text, and the speaker notes list the parts added and retired in the phase.
- ARIA pattern: none.

## Related items

- `timeline-slide`, `layer-stack-slide`, and the example "Architecture slide": the layouts.
