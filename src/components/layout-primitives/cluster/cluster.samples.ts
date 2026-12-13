import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: "Eight items that wrap",
    html: "<div class=\"bx-cluster\"><bx-card variant=\"subtle\">Virtual machines</bx-card><bx-card variant=\"subtle\">Data warehouse</bx-card><bx-card variant=\"subtle\">Object storage</bx-card><bx-card variant=\"subtle\">Relational database</bx-card><bx-card variant=\"subtle\">Message queue</bx-card><bx-card variant=\"subtle\">Pipelines</bx-card><bx-card variant=\"subtle\">Secrets</bx-card><bx-card variant=\"subtle\">Name service</bx-card></div>",
  },
  {
    name: "Two items spread apart",
    html: "<div class=\"bx-cluster bx-cluster--between\"><bx-card variant=\"subtle\">Virtual machines</bx-card><bx-card variant=\"subtle\">Data warehouse</bx-card></div>",
  },
  {
    name: "Three items at the end, tight",
    html: "<div class=\"bx-cluster bx-cluster--tight bx-cluster--end\"><bx-card variant=\"subtle\">Virtual machines</bx-card><bx-card variant=\"subtle\">Data warehouse</bx-card><bx-card variant=\"subtle\">Object storage</bx-card></div>",
  },
];
