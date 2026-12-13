import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Default gap",
    html: "<div class=\"bx-stack\"><div class=\"bx-card bx-card--subtle\"><p>Child 1</p></div><div class=\"bx-card bx-card--subtle\"><p>Child 2</p></div><div class=\"bx-card bx-card--subtle\"><p>Child 3</p></div></div>",
  },
  {
    name: "Tight gap",
    html: "<div class=\"bx-stack bx-stack--tight\"><div class=\"bx-card bx-card--subtle\"><p>Child 1</p></div><div class=\"bx-card bx-card--subtle\"><p>Child 2</p></div><div class=\"bx-card bx-card--subtle\"><p>Child 3</p></div><div class=\"bx-card bx-card--subtle\"><p>Child 4</p></div></div>",
  },
  {
    name: "Section gap",
    html: "<div class=\"bx-stack bx-stack--section\"><div class=\"bx-card bx-card--subtle\"><p>Child 1</p></div><div class=\"bx-card bx-card--subtle\"><p>Child 2</p></div><div class=\"bx-card bx-card--subtle\"><p>Child 3</p></div></div>",
  },
];
