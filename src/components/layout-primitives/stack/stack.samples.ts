import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Default gap",
    html: "<div class=\"cf-stack\"><div class=\"cf-card cf-card--subtle\"><p>Child 1</p></div><div class=\"cf-card cf-card--subtle\"><p>Child 2</p></div><div class=\"cf-card cf-card--subtle\"><p>Child 3</p></div></div>",
  },
  {
    name: "Tight gap",
    html: "<div class=\"cf-stack cf-stack--tight\"><div class=\"cf-card cf-card--subtle\"><p>Child 1</p></div><div class=\"cf-card cf-card--subtle\"><p>Child 2</p></div><div class=\"cf-card cf-card--subtle\"><p>Child 3</p></div><div class=\"cf-card cf-card--subtle\"><p>Child 4</p></div></div>",
  },
  {
    name: "Section gap",
    html: "<div class=\"cf-stack cf-stack--section\"><div class=\"cf-card cf-card--subtle\"><p>Child 1</p></div><div class=\"cf-card cf-card--subtle\"><p>Child 2</p></div><div class=\"cf-card cf-card--subtle\"><p>Child 3</p></div></div>",
  },
];
