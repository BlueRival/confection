## When to use

- Show the 2026 and 2027 milestones of the landing zone program.
- Introduce the phases of a migration plan before the `phased-plan-sequence`.

## When not to use

- More than 6 milestones: group them into phases and show the phases.
- Parallel tracks owned by different teams: use `diagram-canvas` with `lanes` on an `appendix-slide`.
- Dependencies between tasks: use `diagram-canvas`.

## Content rules

1. The title states the message: "The first 3 accounts reach production by June 2027".
2. Example milestones: "March 2026, Organization and folders in place"; "May 2026, Shared VPC and VPN live"; "July 2026, Northgate Clinic in production"; "October 2026, Harbor Supply Company storefront cutover"; "February 2027, Ridgeline Outfitters in production".
3. Time runs from left to right. The earliest milestone is at the left.
4. The status word appears under every milestone. A status is never shown by color alone.

## Accessibility

- 2.4.2 Page titled: the slide has one title, in the title placeholder, and no other slide in the deck has the same title.
- 1.3.2 Meaningful sequence: the reading order is title, phase bands, milestones from left to right, footer.
- 1.4.3 Contrast (minimum): text is 4.5:1 or more against its background in both modes.
- 2.3.3 Animation from interactions: the only transition is an opacity fade.
- 1.3.1 Info and relationships: milestones are an ordered list in time order, each with its date, name, and status.
- 1.4.1 Use of color: each status has a distinct shape and a word.
- ARIA pattern: none.

## Related items

- `phased-plan-sequence`: the slides that follow a phase overview.
- `diagram-canvas`: parallel tracks.
- `capability-map-slide`: status by capability.
